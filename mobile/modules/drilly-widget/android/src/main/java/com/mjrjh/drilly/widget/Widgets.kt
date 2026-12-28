package com.mjrjh.drilly.widget

import android.app.AlarmManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Bundle
import java.util.Calendar
import java.util.GregorianCalendar

private const val PREFERENCES = "drilly_widget"
private const val PAYLOAD_KEY = "payload"

/**
 * The one widget, at every size. The name is from 0.4.0, when it was the smaller
 * of two; Android finds a placed widget by it, so renaming it would remove them.
 */
class SmallWidget : AppWidgetProvider() {
  // Also sent after a reboot, which clears the alarm.
  override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
    drawWidgets(context)
  }

  // From Android 12 the launcher picks the new size's layout by itself.
  override fun onAppWidgetOptionsChanged(
    context: Context,
    manager: AppWidgetManager,
    id: Int,
    options: Bundle
  ) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) drawWidgets(context)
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
  val ids = manager.getAppWidgetIds(ComponentName(context, SmallWidget::class.java))
  if (ids.isEmpty()) return

  val now = GregorianCalendar()
  val state = preferences(context).getString(PAYLOAD_KEY, null)
    ?.let(::parsePayload)
    ?.let { widgetState(it, now) }
  val views = WidgetViews(context, state, now)
  if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
    manager.updateAppWidget(ids, views.forEverySize())
  } else {
    ids.forEach { manager.updateAppWidget(it, views.forOptions(manager.getAppWidgetOptions(it))) }
  }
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
