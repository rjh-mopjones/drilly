package com.mjrjh.drilly.widget

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF

internal enum class Mark { NONE, FLAME, TICK }

/**
 * A progress ring `size` dp across, as a bitmap because RemoteViews has no arcs.
 * An ImageView shows it at that size: the bitmap carries the screen's density.
 */
internal fun ringBitmap(
  context: Context,
  size: Int,
  progress: Float,
  trackColor: Int,
  accentColor: Int,
  mark: Mark
): Bitmap = bitmapOf(context, size.toFloat()) { canvas ->
  // The mockup's two rings: 5 of 40 in the pill, 8 of 84 in the cards.
  val stroke = if (size <= 40) size / 8f else size * 8f / 84
  val inset = stroke / 2 + size * 0.03f
  val circle = RectF(inset, inset, size - inset, size - inset)
  val paint = linePaint(trackColor, stroke)
  canvas.drawOval(circle, paint)

  paint.color = accentColor
  if (progress >= 1) {
    canvas.drawOval(circle, paint)
  } else if (progress > 0) {
    canvas.drawArc(circle, -90f, 360 * progress, false, paint)
  }

  when (mark) {
    Mark.NONE -> {}
    Mark.FLAME -> drawFlame(context, canvas, size * 0.29f, size * 0.25f, size * 0.42f, accentColor)
    Mark.TICK -> {
      // Coordinates from the mockup's 40-wide ring.
      canvas.scale(size / 40f, size / 40f)
      val tick = Path().apply {
        moveTo(13.5f, 20.5f)
        lineTo(18f, 25f)
        lineTo(26.5f, 15.5f)
      }
      canvas.drawPath(tick, linePaint(accentColor, 2.6f))
    }
  }
}

internal fun flameBitmap(context: Context, size: Float, color: Int): Bitmap =
  bitmapOf(context, size) { drawFlame(context, it, 0f, 0f, size, color) }

private fun drawFlame(context: Context, canvas: Canvas, x: Float, y: Float, size: Float, color: Int) {
  val flame = context.getDrawable(R.drawable.drilly_widget_flame)?.mutate() ?: return
  flame.setTint(color)
  flame.setBounds(0, 0, flame.intrinsicWidth, flame.intrinsicHeight)
  canvas.save()
  canvas.translate(x, y)
  canvas.scale(size / flame.intrinsicWidth, size / flame.intrinsicHeight)
  flame.draw(canvas)
  canvas.restore()
}

private fun linePaint(color: Int, width: Float) = Paint(Paint.ANTI_ALIAS_FLAG).apply {
  this.color = color
  style = Paint.Style.STROKE
  strokeWidth = width
  strokeCap = Paint.Cap.ROUND
  strokeJoin = Paint.Join.ROUND
}

/** A square bitmap whose canvas is measured in dp. */
private fun bitmapOf(context: Context, size: Float, draw: (Canvas) -> Unit): Bitmap {
  val metrics = context.resources.displayMetrics
  val pixels = Math.round(size * metrics.density)
  val bitmap = Bitmap.createBitmap(metrics, pixels, pixels, Bitmap.Config.ARGB_8888)
  draw(Canvas(bitmap).apply { scale(metrics.density, metrics.density) })
  return bitmap
}
