package com.mjrjh.drilly.widget

import android.content.Context
import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class DrillyWidgetModule : Module() {
  private val context: Context
    get() = appContext.reactContext ?: throw Exceptions.ReactContextLost()

  override fun definition() = ModuleDefinition {
    Name("DrillyWidget")

    AsyncFunction("setPayload") { json: String ->
      if (parsePayload(json) == null) return@AsyncFunction false
      storePayload(context, json)
      drawWidgets(context)
      return@AsyncFunction true
    }
  }
}
