package com.mjrjh.drilly.widget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.util.SizeF
import android.util.TypedValue
import android.view.View
import android.widget.RemoteViews
import androidx.annotation.ColorRes
import androidx.annotation.RequiresApi
import java.util.Calendar
import kotlin.math.ceil

private enum class Shape {
  PILL,
  TALL,
  WIDE,
  /** A tall card with the decks beside it, and the week under them. */
  DECKS_BESIDE,
  /** A wide card with the decks under the week. */
  DECKS_BELOW
}

/**
 * A layout and the smallest widget, in dp, that it fits. RemoteViews cannot
 * measure, so what should grow with the widget is fixed per variant.
 */
private class Variant(
  val shape: Shape,
  val minWidth: Int,
  val minHeight: Int,
  val ring: Int,
  /**
   * Text heights in dp, not sp: a three-digit streak has to fit beside the ring,
   * and the count inside it.
   */
  val streakSize: Int,
  val countSize: Int = 0,
  /** Whether there is room for everything the shape can show. */
  val full: Boolean = true
) {
  val area get() = minWidth * minHeight
}

private val NARROW = listOf(
  Variant(Shape.PILL, 40, 30, ring = 40, streakSize = 20, full = false),
  Variant(Shape.PILL, 166, 30, ring = 40, streakSize = 20),
  Variant(Shape.TALL, 90, 124, ring = 64, streakSize = 24, countSize = 18, full = false),
  Variant(Shape.TALL, 100, 180, ring = 84, streakSize = 28, countSize = 22),
  Variant(Shape.TALL, 130, 230, ring = 112, streakSize = 36, countSize = 30),
  Variant(Shape.TALL, 164, 280, ring = 140, streakSize = 44, countSize = 38)
)

private val WITHOUT_DECKS = NARROW + listOf(
  Variant(Shape.WIDE, 220, 124, ring = 64, streakSize = 32, countSize = 18, full = false),
  Variant(Shape.WIDE, 220, 184, ring = 84, streakSize = 40, countSize = 22),
  Variant(Shape.WIDE, 262, 236, ring = 112, streakSize = 48, countSize = 30),
  Variant(Shape.WIDE, 290, 280, ring = 136, streakSize = 48, countSize = 36)
)

/** Fits four decks beside the ring with the week under them, at the default font size. */
private const val WEEK_UNDER_DECKS_HEIGHT = 168

/** How much of that is text, which grows with the font size. */
private const val WEEK_UNDER_DECKS_TEXT = 70

/**
 * The deck heights fit four decks, so the layout does not change as decks come and
 * go. The one nearest the widget's size is shown, so the larger wide cards are left out,
 * and the decks go under the week from the same width as they go beside the ring: either
 * would win over it. Android takes at most 16 sizes.
 */
private val WITH_DECKS = NARROW + listOf(
  Variant(Shape.WIDE, 220, 124, ring = 64, streakSize = 32, countSize = 18, full = false),
  Variant(Shape.WIDE, 220, 184, ring = 84, streakSize = 40, countSize = 22),
  Variant(Shape.DECKS_BESIDE, 250, 152, ring = 64, streakSize = 24, countSize = 18, full = false),
  Variant(Shape.DECKS_BESIDE, 250, WEEK_UNDER_DECKS_HEIGHT, ring = 64, streakSize = 24, countSize = 18),
  Variant(Shape.DECKS_BESIDE, 250, 180, ring = 84, streakSize = 28, countSize = 22),
  Variant(Shape.DECKS_BESIDE, 250, 230, ring = 96, streakSize = 32, countSize = 26),
  Variant(Shape.DECKS_BELOW, 250, 300, ring = 64, streakSize = 32, countSize = 18),
  Variant(Shape.DECKS_BELOW, 250, 340, ring = 84, streakSize = 40, countSize = 22),
  Variant(Shape.DECKS_BELOW, 262, 372, ring = 112, streakSize = 48, countSize = 30)
)

/** As above, but a card too short for the week above the decks shows only the week. */
private val WITH_WEEK_OVER_DECKS = NARROW + listOf(
  Variant(Shape.WIDE, 220, 124, ring = 64, streakSize = 32, countSize = 18, full = false),
  Variant(Shape.WIDE, 220, 184, ring = 84, streakSize = 40, countSize = 22),
  Variant(Shape.WIDE, 262, 236, ring = 112, streakSize = 48, countSize = 30),
  Variant(Shape.DECKS_BELOW, 250, 300, ring = 64, streakSize = 32, countSize = 18),
  Variant(Shape.DECKS_BELOW, 250, 340, ring = 84, streakSize = 40, countSize = 22),
  Variant(Shape.DECKS_BELOW, 262, 372, ring = 112, streakSize = 48, countSize = 30)
)

/** The RemoteViews for one state, at whatever size a widget is. */
internal class WidgetViews(
  private val context: Context,
  private val state: WidgetState?,
  private val now: Calendar
) {
  private val options = state?.options ?: Options()
  private val palette = paletteOf(options.colour, state?.status, options.outline)
  private val weekUnderDecksHeight = WEEK_UNDER_DECKS_HEIGHT +
    ceil(WEEK_UNDER_DECKS_TEXT * (context.resources.configuration.fontScale - 1).coerceAtLeast(0f)).toInt()
  private val variants = when {
    !options.decks || state?.decks.isNullOrEmpty() -> WITHOUT_DECKS
    options.week && options.weekOverDecks -> WITH_WEEK_OVER_DECKS
    // With a large font the week fits from a height that is not in the list.
    weekUnderDecksHeight > 180 -> WITH_DECKS +
      Variant(Shape.DECKS_BESIDE, 250, weekUnderDecksHeight, ring = 84, streakSize = 28, countSize = 22)
    else -> WITH_DECKS
  }
  // Variants share bitmaps, which are the bulk of what is sent to the launcher.
  private val rings = mutableMapOf<Int, Bitmap>()

  @RequiresApi(Build.VERSION_CODES.S)
  fun forEverySize(): RemoteViews = RemoteViews(
    variants.associate { SizeF(it.minWidth.toFloat(), it.minHeight.toFloat()) to draw(it) }
  )

  /** Before Android 12. The options hold the size in each orientation. */
  fun forOptions(options: Bundle): RemoteViews {
    val landscape = bestFit(
      options.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH),
      options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT)
    )
    val portrait = bestFit(
      options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH),
      options.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT)
    )
    return RemoteViews(draw(landscape), draw(portrait))
  }

  /**
   * The rule Android 12 applies: of those that fit, the nearest in size, or else the
   * smallest. Its documentation says the largest, but its code does this.
   */
  private fun bestFit(width: Int, height: Int): Variant =
    variants.filter { it.minWidth <= width && it.minHeight <= height }
      .minByOrNull { square(width - it.minWidth) + square(height - it.minHeight) }
      ?: variants.minBy { it.area }

  private fun draw(variant: Variant): RemoteViews {
    // With no data there is nothing to put beside the ring of a wide card.
    val shape = if (state == null && variant.shape == Shape.WIDE) Shape.TALL else variant.shape
    val views = RemoteViews(context.packageName, layoutOf(shape))

    // The launcher may apply this to the views it already shows, so set everything
    // that differs between states, never only what this state changes.
    val surface = if (shape == Shape.PILL) palette.surface.pill else palette.surface.card
    views.setInt(android.R.id.background, "setBackgroundResource", surface)
    views.setImageViewBitmap(R.id.drilly_widget_ring, ring(variant.ring))
    views.setTextViewText(R.id.drilly_widget_streak, state?.streak?.toString() ?: "")
    views.setTextViewTextSize(
      R.id.drilly_widget_streak,
      TypedValue.COMPLEX_UNIT_DIP,
      variant.streakSize.toFloat()
    )
    views.setTextColor(R.id.drilly_widget_streak, context.getColor(palette.streak))
    views.setViewVisibility(R.id.drilly_widget_header, visibleIf(state != null))
    views.setTextColor(R.id.drilly_widget_label, context.getColor(palette.label))
    views.setTextViewText(R.id.drilly_widget_message, message(shape))

    if (shape == Shape.PILL) drawPill(views, variant) else drawCard(views, shape, variant)

    val tapTarget = if (shape == Shape.PILL) R.id.drilly_widget_root else android.R.id.background
    views.setOnClickPendingIntent(tapTarget, openApp())
    return views
  }

  private fun drawPill(views: RemoteViews, variant: Variant) {
    // The narrow pill has room for the number and one word.
    val label = if (variant.full) R.string.drilly_widget_day_streak else R.string.drilly_widget_streak
    views.setTextViewText(R.id.drilly_widget_label, context.getString(label))
    views.setViewVisibility(R.id.drilly_widget_label, visibleIf(variant.full))
    if (!variant.full && state != null) {
      views.setTextViewText(R.id.drilly_widget_message, context.getString(label))
    }
    views.setViewVisibility(R.id.drilly_widget_words, visibleIf(variant.full || state != null))
    val messageColor = if (state == null) palette.strong else palette.label
    views.setTextColor(R.id.drilly_widget_message, context.getColor(messageColor))
  }

  private fun drawCard(views: RemoteViews, shape: Shape, variant: Variant) {
    val wide = shape == Shape.WIDE || shape == Shape.DECKS_BELOW
    val flame = flameBitmap(context, variant.streakSize * 0.64f, context.getColor(palette.accent))
    views.setImageViewBitmap(R.id.drilly_widget_flame, flame)
    views.setViewVisibility(R.id.drilly_widget_label, visibleIf(state != null && (wide || variant.full)))
    views.setViewVisibility(
      R.id.drilly_widget_message,
      visibleIf(state == null || (options.message && (wide || variant.full)))
    )
    views.setTextColor(R.id.drilly_widget_message, context.getColor(palette.text))

    // The tick and the flame take the place of the count.
    val showCount = state != null && state.status != Status.DONE
    views.setViewVisibility(R.id.drilly_widget_ring_text, visibleIf(showCount))
    views.setTextViewText(R.id.drilly_widget_count, "${state?.count ?: 0}")
    views.setTextViewTextSize(
      R.id.drilly_widget_count,
      TypedValue.COMPLEX_UNIT_DIP,
      variant.countSize.toFloat()
    )
    views.setTextColor(R.id.drilly_widget_count, context.getColor(palette.strong))
    views.setTextColor(R.id.drilly_widget_quota, context.getColor(palette.muted))
    views.setTextViewText(
      R.id.drilly_widget_quota,
      context.getString(R.string.drilly_widget_of, state?.quota ?: 0)
    )
    if (shape == Shape.TALL) return
    val weekFits = variant.full &&
      (shape != Shape.DECKS_BESIDE || variant.minHeight >= weekUnderDecksHeight)
    drawWeek(views, shape, if (weekFits && options.week) state?.week else null)
    drawDecks(views, shape, if (shape == Shape.WIDE) emptyList() else state?.decks.orEmpty())
  }

  private fun drawDecks(views: RemoteViews, shape: Shape, decks: List<Deck>) {
    views.setViewVisibility(R.id.drilly_widget_decks, visibleIf(decks.isNotEmpty()))
    views.removeAllViews(R.id.drilly_widget_decks)
    // Beside the ring the rows share out the height, so this is only the least between them.
    val padding = Math.round(
      (if (shape == Shape.DECKS_BESIDE) 2 else 4) * context.resources.displayMetrics.density
    )
    for (deck in decks) {
      val row = RemoteViews(context.packageName, R.layout.drilly_widget_deck)
      row.setViewPadding(R.id.drilly_widget_deck, 0, padding, 0, padding)
      row.setTextViewText(R.id.drilly_widget_deck_title, deck.title)
      row.setTextViewText(
        R.id.drilly_widget_deck_percent,
        context.getString(R.string.drilly_widget_percent, deck.percent)
      )
      row.setTextColor(R.id.drilly_widget_deck_title, context.getColor(palette.text))
      row.setTextColor(R.id.drilly_widget_deck_percent, context.getColor(palette.strong))
      row.setInt(R.id.drilly_widget_deck_track, "setColorFilter", context.getColor(palette.markTrack))
      row.setInt(R.id.drilly_widget_deck_bar, "setColorFilter", context.getColor(palette.mark))
      row.setInt(R.id.drilly_widget_deck_bar, "setImageLevel", deck.percent * 100)
      views.addView(R.id.drilly_widget_decks, row)
    }
  }

  private fun drawWeek(views: RemoteViews, shape: Shape, week: String?) {
    views.setViewVisibility(R.id.drilly_widget_week, visibleIf(week != null))
    views.removeAllViews(R.id.drilly_widget_week)
    if (week == null) return

    views.setContentDescription(
      R.id.drilly_widget_week,
      context.getString(
        R.string.drilly_widget_week,
        week.count { it == 'd' },
        week.count { it == 'f' }
      )
    )
    val today = now.get(Calendar.DAY_OF_WEEK) - Calendar.SUNDAY
    week.forEachIndexed { i, status ->
      // The last of the seven is today, which is also the letter seven days back.
      val letter = WEEKDAYS[(today + 1 + i) % WEEKDAYS.length].toString()
      val color = if (i == week.lastIndex) palette.strong else palette.muted
      views.addView(R.id.drilly_widget_week, dayOf(shape, status, letter, color))
    }
  }

  private fun dayOf(shape: Shape, status: Char, letter: String, @ColorRes letterColor: Int): RemoteViews {
    val (dot, tint) = when (status) {
      'd' -> R.drawable.drilly_widget_day to context.getColor(palette.mark)
      't' -> R.drawable.drilly_widget_day_today to context.getColor(palette.mark)
      'f' -> palette.frozenDay to Color.TRANSPARENT
      else -> R.drawable.drilly_widget_day to context.getColor(palette.markTrack)
    }
    val layout =
      if (shape == Shape.DECKS_BESIDE) R.layout.drilly_widget_day_small else R.layout.drilly_widget_day
    return RemoteViews(context.packageName, layout).apply {
      setImageViewResource(R.id.drilly_widget_day_dot, dot)
      setInt(R.id.drilly_widget_day_dot, "setColorFilter", tint)
      setTextViewText(R.id.drilly_widget_day_letter, letter)
      setTextColor(R.id.drilly_widget_day_letter, context.getColor(letterColor))
    }
  }

  private fun message(shape: Shape): String {
    val wide = shape == Shape.WIDE || shape == Shape.DECKS_BELOW
    val left = state?.let { it.quota - it.count } ?: 0
    return when (state?.status) {
      null -> context.getString(R.string.drilly_widget_empty)
      Status.IN_PROGRESS -> when (shape) {
        Shape.PILL -> context.getString(R.string.drilly_widget_progress, state.count, state.quota)
        Shape.TALL, Shape.DECKS_BESIDE -> context.getString(R.string.drilly_widget_to_go, left)
        Shape.WIDE, Shape.DECKS_BELOW -> context.resources.getQuantityString(
          if (state.streak > 0) R.plurals.drilly_widget_to_keep else R.plurals.drilly_widget_to_start,
          left,
          left
        )
      }
      Status.DONE -> context.getString(R.string.drilly_widget_done)
      Status.STREAK_ENDS ->
        context.getString(if (wide) R.string.drilly_widget_ends_long else R.string.drilly_widget_ends)
      Status.FREEZE_USED ->
        context.getString(if (wide) R.string.drilly_widget_freeze_long else R.string.drilly_widget_freeze)
    }
  }

  private fun ring(size: Int): Bitmap = rings.getOrPut(size) {
    val mark = when {
      state?.status == Status.DONE -> Mark.TICK
      state == null || size == PILL_RING -> Mark.FLAME
      else -> Mark.NONE
    }
    val done = state?.let { it.count.toFloat() / it.quota } ?: 0f
    ringBitmap(context, size, done, context.getColor(palette.track), context.getColor(palette.accent), mark)
  }

  /** `pathForLink` in mobile/lib/shell.ts turns the link into a page. */
  private fun openApp(): PendingIntent {
    val link = when (options.tap) {
      Tap.TODAY -> "drilly://today"
      Tap.SESSION -> "drilly://today/session"
      Tap.HOME -> "drilly://home"
    }
    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(link))
      .setPackage(context.packageName)
      .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    return PendingIntent.getActivity(
      context,
      0,
      intent,
      PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )
  }
}

/** The only ring too small to hold the count. */
private const val PILL_RING = 40

private const val WEEKDAYS = "SMTWTFS"

private fun layoutOf(shape: Shape): Int = when (shape) {
  Shape.PILL -> R.layout.drilly_widget_pill
  Shape.TALL -> R.layout.drilly_widget_tall
  Shape.WIDE, Shape.DECKS_BELOW -> R.layout.drilly_widget_wide
  Shape.DECKS_BESIDE -> R.layout.drilly_widget_beside
}

private fun square(n: Int): Int = n * n

private fun visibleIf(visible: Boolean): Int = if (visible) View.VISIBLE else View.GONE
