package com.mjrjh.drilly.widget

import androidx.annotation.ColorRes
import androidx.annotation.DrawableRes

/** Every colour of a widget in one state. The drawing code has none of its own. */
internal class Palette(
  val surface: Surface,
  /** The flame, the ring and its tick. */
  @ColorRes val accent: Int,
  /** The part of the ring still to fill. */
  @ColorRes val track: Int,
  @ColorRes val streak: Int,
  /** The count, the percentages and today's letter. */
  @ColorRes val strong: Int,
  /** Deck titles, and the message on a card. */
  @ColorRes val text: Int,
  /** The quota, and the letters of the days before today. */
  @ColorRes val muted: Int,
  /** The words beside or under the streak, and the message in the pill. */
  @ColorRes val label: Int = muted,
  /** Deck bars, and the dots for today and for days done. */
  @ColorRes val mark: Int = accent,
  /** What is left of a deck bar, and the dots for days missed. */
  @ColorRes val markTrack: Int = track,
  /** Has two colours of its own, which must show on the surface. */
  @DrawableRes val frozenDay: Int = R.drawable.drilly_widget_day_frozen
)

/** A background, which has round ends in the pill and round corners in the cards. */
internal enum class Surface(@DrawableRes val pill: Int, @DrawableRes val card: Int) {
  DARK(R.drawable.drilly_widget_pill_normal, R.drawable.drilly_widget_card_normal),
  DARK_AMBER(R.drawable.drilly_widget_pill_done, R.drawable.drilly_widget_card_done),
  DARK_ORANGE(R.drawable.drilly_widget_pill_risk, R.drawable.drilly_widget_card_risk),
  ORANGE_OUTLINE(R.drawable.drilly_widget_pill_orange_outline, R.drawable.drilly_widget_card_orange_outline),
  GREEN_OUTLINE(R.drawable.drilly_widget_pill_green_outline, R.drawable.drilly_widget_card_green_outline),
  RED_OUTLINE(R.drawable.drilly_widget_pill_red_outline, R.drawable.drilly_widget_card_red_outline),
  AMBER(R.drawable.drilly_widget_pill_amber, R.drawable.drilly_widget_card_amber),
  ORANGE(R.drawable.drilly_widget_pill_orange, R.drawable.drilly_widget_card_orange),
  GREEN(R.drawable.drilly_widget_pill_green, R.drawable.drilly_widget_card_green),
  RED(R.drawable.drilly_widget_pill_red, R.drawable.drilly_widget_card_red)
}

private val DARK = dark(Surface.DARK, R.color.drilly_widget_amber, streak = R.color.drilly_widget_strong)
private val DARK_DONE = dark(Surface.DARK, R.color.drilly_widget_amber)

private val TINTED_DONE = Palette(
  surface = Surface.DARK_AMBER,
  accent = R.color.drilly_widget_amber,
  track = R.color.drilly_widget_track,
  streak = R.color.drilly_widget_amber,
  strong = R.color.drilly_widget_strong,
  text = R.color.drilly_widget_text,
  muted = R.color.drilly_widget_muted,
  label = R.color.drilly_widget_text
)

private val TINTED_EVENING = Palette(
  surface = Surface.DARK_ORANGE,
  accent = R.color.drilly_widget_orange,
  track = R.color.drilly_widget_track_risk,
  streak = R.color.drilly_widget_orange,
  strong = R.color.drilly_widget_strong,
  text = R.color.drilly_widget_text,
  muted = R.color.drilly_widget_muted,
  label = R.color.drilly_widget_text,
  mark = R.color.drilly_widget_amber,
  markTrack = R.color.drilly_widget_track
)

private val ORANGE_OUTLINE = dark(Surface.ORANGE_OUTLINE, R.color.drilly_widget_orange)
private val GREEN_OUTLINE = dark(Surface.GREEN_OUTLINE, R.color.drilly_widget_green)
private val RED_OUTLINE = dark(Surface.RED_OUTLINE, R.color.drilly_widget_red)

/** Accents without its outline: the same colours on the plain dark surface. */
private val ORANGE_ACCENTS = dark(Surface.DARK, R.color.drilly_widget_orange)
private val GREEN_ACCENTS = dark(Surface.DARK, R.color.drilly_widget_green)
private val RED_ACCENTS = dark(Surface.DARK, R.color.drilly_widget_red)

private val AMBER = solid(
  Surface.AMBER,
  R.color.drilly_widget_on_amber,
  R.color.drilly_widget_on_amber_text,
  R.color.drilly_widget_on_amber_track
)
private val ORANGE = solid(
  Surface.ORANGE,
  R.color.drilly_widget_on_orange,
  R.color.drilly_widget_on_orange_text,
  R.color.drilly_widget_on_orange_track
)
private val GREEN = solid(
  Surface.GREEN,
  R.color.drilly_widget_on_green,
  R.color.drilly_widget_on_green_text,
  R.color.drilly_widget_on_green_track
)
private val RED = solid(
  Surface.RED,
  R.color.drilly_widget_on_red,
  R.color.drilly_widget_on_red_text,
  R.color.drilly_widget_on_red_track
)

/** No status, before there is any data, looks like cards owed. */
internal fun paletteOf(options: Options, status: Status?): Palette = when (options.colour) {
  Colour.ACCENTS -> pick(
    status,
    owed = if (options.outline) ORANGE_OUTLINE else ORANGE_ACCENTS,
    done = if (options.outline && options.outlineDone) GREEN_OUTLINE else GREEN_ACCENTS,
    evening = if (options.outline) RED_OUTLINE else RED_ACCENTS
  )
  Colour.CLASSIC -> pick(status, owed = DARK, done = TINTED_DONE, evening = TINTED_EVENING)
  Colour.LOUD -> pick(status, owed = AMBER, done = DARK_DONE, evening = TINTED_EVENING)
  Colour.REWARD -> pick(status, owed = DARK, done = AMBER, evening = TINTED_EVENING)
  Colour.SOLID -> pick(status, owed = ORANGE, done = GREEN, evening = RED)
}

private fun pick(status: Status?, owed: Palette, done: Palette, evening: Palette): Palette = when (status) {
  null, Status.IN_PROGRESS -> owed
  Status.DONE -> done
  Status.STREAK_ENDS, Status.FREEZE_USED -> evening
}

private fun dark(surface: Surface, @ColorRes accent: Int, @ColorRes streak: Int = accent) = Palette(
  surface = surface,
  accent = accent,
  track = R.color.drilly_widget_track,
  streak = streak,
  strong = R.color.drilly_widget_strong,
  text = R.color.drilly_widget_text,
  muted = R.color.drilly_widget_muted
)

private fun solid(surface: Surface, @ColorRes strong: Int, @ColorRes text: Int, @ColorRes track: Int) = Palette(
  surface = surface,
  accent = strong,
  track = track,
  streak = strong,
  strong = strong,
  text = text,
  muted = text,
  frozenDay = R.drawable.drilly_widget_day_frozen_solid
)
