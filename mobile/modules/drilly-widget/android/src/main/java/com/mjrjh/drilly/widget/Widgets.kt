package com.mjrjh.drilly.widget

import android.app.AlarmManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.view.View
import android.widget.RemoteViews
import java.util.Calendar
import java.util.GregorianCalendar

private const val PREFERENCES = "drilly_widget"
private const val PAYLOAD_KEY = "payload"

// Android wants one receiver class per entry in the widget picker.
class SmallWidget : DrillyWidget()

class WideWidget : DrillyWidget()

abstract class DrillyWidget : AppWidgetProvider() {
  // Also sent after a reboot, which clears the alarm.
  override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
    drawWidgets(context)
  }
}

/** The clock or the timezone changed, or the alarm for the next boundary fired. */
class RedrawReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    drawWidgets(context)
  }
}

internal fun storePayload(context: Context, json: String) {
  preferences(context).edit().putString(PAYLOAD_KEY, json).apply()
}

private fun preferences(context: Context) =
  context.getSharedPreferences(PREFERENCES, Context.MODE_PRIVATE)

/** Draws every widget from the stored payload and the current time. */
internal fun drawWidgets(context: Context) {
  // Null on devices without widget support.
  val manager: AppWidgetManager = AppWidgetManager.getInstance(context) ?: return
  val small = manager.getAppWidgetIds(ComponentName(context, SmallWidget::class.java))
  val wide = manager.getAppWidgetIds(ComponentName(context, WideWidget::class.java))
  if (small.isEmpty() && wide.isEmpty()) return

  val now = GregorianCalendar()
  val state = preferences(context).getString(PAYLOAD_KEY, null)
    ?.let(::parsePayload)
    ?.let { widgetState(it, now) }
  manager.updateAppWidget(small, smallViews(context, state))
  manager.updateAppWidget(wide, wideViews(context, state))
  armNextDraw(context, now)
}

/**
 * Inexact, so it needs no permission, and RTC, so it does not wake the device:
 * a sleeping one redraws when it wakes. Replaces the alarm already set.
 */
private fun armNextDraw(context: Context, now: Calendar) {
  val redraw = PendingIntent.getBroadcast(
    context,
    0,
    Intent(context, RedrawReceiver::class.java),
    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
  )
  val alarms = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
  alarms.set(AlarmManager.RTC, nextBoundary(now).timeInMillis, redraw)
}

private fun smallViews(context: Context, state: WidgetState?): RemoteViews {
  val views = baseViews(context, R.layout.drilly_widget_small, state)
  val message = when (state?.status) {
    null -> context.getString(R.string.drilly_widget_empty)
    Status.IN_PROGRESS -> progressText(context, state)
    Status.DONE -> context.getString(R.string.drilly_widget_done)
    Status.STREAK_ENDS -> context.getString(R.string.drilly_widget_ends_short)
    Status.FREEZE_USED -> context.getString(R.string.drilly_widget_freeze_short)
  }
  views.setTextViewText(R.id.drilly_widget_message, message)
  return views
}

private fun wideViews(context: Context, state: WidgetState?): RemoteViews {
  val views = baseViews(context, R.layout.drilly_widget_wide, state)
  views.setViewVisibility(R.id.drilly_widget_streak_column, visibleIf(state != null))

  val toSave = state?.let { context.getString(R.string.drilly_widget_to_save, it.quota) }
  val (message, detail) = when (state?.status) {
    null -> context.getString(R.string.drilly_widget_empty) to
      context.getString(R.string.drilly_widget_empty_detail)
    Status.IN_PROGRESS -> progressText(context, state) to null
    Status.DONE -> context.getString(R.string.drilly_widget_done) to progressText(context, state)
    Status.STREAK_ENDS -> context.getString(R.string.drilly_widget_ends) to toSave
    Status.FREEZE_USED -> context.getString(R.string.drilly_widget_freeze) to toSave
  }
  views.setTextViewText(R.id.drilly_widget_message, message)
  views.setTextViewText(R.id.drilly_widget_detail, detail)
  views.setViewVisibility(R.id.drilly_widget_detail, visibleIf(detail != null))
  return views
}

/** What both sizes share: the colours, the streak, the bar and the tap. */
private fun baseViews(context: Context, layout: Int, state: WidgetState?): RemoteViews {
  val (background, streakColor) = when (state?.status) {
    null, Status.IN_PROGRESS -> R.drawable.drilly_widget_bg to R.color.drilly_widget_strong
    Status.DONE -> R.drawable.drilly_widget_bg_done to R.color.drilly_widget_amber
    Status.STREAK_ENDS, Status.FREEZE_USED ->
      R.drawable.drilly_widget_bg_risk to R.color.drilly_widget_risk
  }

  // The launcher may apply this to the views it already shows, so set everything
  // that differs between states, never only what this state changes.
  return RemoteViews(context.packageName, layout).apply {
    setInt(android.R.id.background, "setBackgroundResource", background)
    setTextViewText(R.id.drilly_widget_streak, state?.streak?.toString() ?: "")
    setTextColor(R.id.drilly_widget_streak, context.getColor(streakColor))
    setProgressBar(R.id.drilly_widget_progress, state?.quota ?: 1, state?.count ?: 0, false)
    setViewVisibility(R.id.drilly_widget_progress, visibleIf(state?.status == Status.IN_PROGRESS))
    setOnClickPendingIntent(android.R.id.background, openApp(context))
  }
}

private fun openApp(context: Context): PendingIntent? =
  context.packageManager.getLaunchIntentForPackage(context.packageName)?.let {
    PendingIntent.getActivity(
      context,
      0,
      it,
      PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )
  }

private fun progressText(context: Context, state: WidgetState): String =
  context.getString(R.string.drilly_widget_progress, state.count, state.quota)

private fun visibleIf(visible: Boolean): Int = if (visible) View.VISIBLE else View.GONE
