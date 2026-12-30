package com.mjrjh.drilly.widget

import java.util.Calendar
import java.util.GregorianCalendar
import java.util.Locale
import org.json.JSONArray
import org.json.JSONException
import org.json.JSONObject

/** From this hour, a day with no cards done puts the streak at risk. */
internal const val RISK_HOUR = 18

private const val PAYLOAD_VERSION = 1
private const val STREAK_DAYS = 4
private const val MAX_DECKS = 4
private val WEEK = Regex("[dfmt]{7}")
private val DAY_KEY = Regex("""\d{4}-\d{2}-\d{2}""")

/** `WidgetPayload` in mobile/lib/daily.ts, which says what the fields mean. */
internal data class Payload(
  val day: String,
  val count: Int,
  val quota: Int,
  val streaks: List<Int>,
  /** Null from a page older than 0.4.1, or if malformed. */
  val weeks: List<String>?,
  /** Empty from a page older than 0.4.2, or if malformed. */
  val decks: List<Deck>,
  val options: Options
)

/** An active deck and its mastery, 0..100. */
internal data class Deck(val title: String, val percent: Int)

/** `WidgetOptions` in mobile/lib/widgetOptions.ts, with the same defaults. */
internal data class Options(
  val tap: Tap = Tap.TODAY,
  val decks: Boolean = true,
  val week: Boolean = true,
  /** At a size with room for only one of them. */
  val weekOverDecks: Boolean = false,
  val message: Boolean = true,
  val colour: Colour = Colour.ACCENTS,
  /** Only Accents has one. */
  val outline: Boolean = true,
  /** Whether that outline stays once the day is done. */
  val outlineDone: Boolean = true
)

internal enum class Tap { TODAY, SESSION, HOME }

/** What each looks like is in Palette.kt. */
internal enum class Colour { ACCENTS, CLASSIC, LOUD, REWARD, SOLID }

/** Null unless the JSON is a complete payload of the version this app knows. */
internal fun parsePayload(json: String): Payload? {
  try {
    val parsed = JSONObject(json)
    if (parsed.getInt("v") != PAYLOAD_VERSION) return null
    val streaks = parsed.getJSONArray("streaks")
    val payload = Payload(
      day = parsed.getString("day"),
      count = parsed.getInt("count"),
      quota = parsed.getInt("quota"),
      streaks = List(streaks.length()) { streaks.getInt(it) },
      weeks = parseWeeks(parsed.optJSONArray("weeks")),
      decks = parseDecks(parsed.optJSONArray("decks")),
      options = parseOptions(parsed.optJSONObject("opts"))
    )
    val valid = DAY_KEY.matches(payload.day) &&
      payload.count >= 0 &&
      payload.quota > 0 &&
      payload.streaks.size == STREAK_DAYS &&
      payload.streaks.all { it >= 0 }
    return if (valid) payload else null
  } catch (e: JSONException) {
    return null
  }
}

private fun parseWeeks(json: JSONArray?): List<String>? {
  if (json == null) return null
  val weeks = List(json.length()) { json.optString(it) }
  return if (weeks.size == STREAK_DAYS && weeks.all(WEEK::matches)) weeks else null
}

private fun parseDecks(json: JSONArray?): List<Deck> {
  if (json == null) return emptyList()
  val decks = List(minOf(json.length(), MAX_DECKS)) {
    val deck = json.optJSONObject(it)
    Deck(deck?.optString("title") ?: "", deck?.optInt("pct", -1) ?: -1)
  }
  return if (decks.all { it.title.isNotBlank() && it.percent in 0..100 }) decks else emptyList()
}

private fun parseOptions(json: JSONObject?): Options {
  if (json == null) return Options()
  return Options(
    tap = when (json.optString("tap")) {
      "session" -> Tap.SESSION
      "home" -> Tap.HOME
      else -> Tap.TODAY
    },
    decks = json.optBoolean("decks", true),
    week = json.optBoolean("week", true),
    weekOverDecks = json.optString("wide") == "week",
    message = json.optBoolean("message", true),
    colour = when (json.optString("colour")) {
      "classic" -> Colour.CLASSIC
      "loud" -> Colour.LOUD
      "reward" -> Colour.REWARD
      "solid" -> Colour.SOLID
      else -> Colour.ACCENTS
    },
    outline = json.optBoolean("outline", true),
    outlineDone = json.optBoolean("outlineDone", true)
  )
}

internal enum class Status { IN_PROGRESS, DONE, STREAK_ENDS, FREEZE_USED }

internal data class WidgetState(
  val status: Status,
  val streak: Int,
  val count: Int,
  val quota: Int,
  /** The seven days ending today, or null when they are not known. */
  val week: String?,
  val decks: List<Deck>,
  val options: Options
)

/** What to show at `now`, which may be days after the payload was stored. */
internal fun widgetState(payload: Payload, now: Calendar): WidgetState {
  val daysOld = daysSince(payload.day, now)
  val count = if (daysOld == 0) payload.count else 0
  val streak = payload.streaks.getOrElse(daysOld) { 0 }
  val tomorrow = payload.streaks.getOrElse(daysOld + 1) { 0 }

  val atRisk = now.get(Calendar.HOUR_OF_DAY) >= RISK_HOUR && count == 0 && tomorrow < streak
  val status = when {
    count >= payload.quota -> Status.DONE
    atRisk && tomorrow == 0 -> Status.STREAK_ENDS
    atRisk -> Status.FREEZE_USED
    else -> Status.IN_PROGRESS
  }
  // A payload from a day still to come has a week that does not end today.
  val week = if (payload.day <= dayKey(now)) payload.weeks?.getOrNull(daysOld) else null
  return WidgetState(status, streak, count, payload.quota, week, payload.decks, payload.options)
}

/**
 * Whole days from `day` to `now`, up to STREAK_DAYS, past which the streak is 0
 * however old the payload is. A `day` still to come, after flying west or
 * setting the clock back, counts as today.
 *
 * Steps back through the calendar because java.time needs Android 8.
 */
private fun daysSince(day: String, now: Calendar): Int {
  val date = now.clone() as Calendar
  for (days in 0 until STREAK_DAYS) {
    if (dayKey(date) <= day) return days
    date.add(Calendar.DAY_OF_MONTH, -1)
  }
  return STREAK_DAYS
}

/** Matches `dayKey` in mobile/lib/daily.ts. */
private fun dayKey(date: Calendar): String = String.format(
  Locale.US,
  "%04d-%02d-%02d",
  date.get(Calendar.YEAR),
  date.get(Calendar.MONTH) + 1,
  date.get(Calendar.DAY_OF_MONTH)
)

/** The next time the state can change by itself: 18:00, or else midnight. */
internal fun nextBoundary(now: Calendar): Calendar {
  val (year, month, day) = listOf(Calendar.YEAR, Calendar.MONTH, Calendar.DAY_OF_MONTH).map(now::get)
  return if (now.get(Calendar.HOUR_OF_DAY) < RISK_HOUR) {
    GregorianCalendar(year, month, day, RISK_HOUR, 0)
  } else {
    GregorianCalendar(year, month, day + 1)
  }
}
