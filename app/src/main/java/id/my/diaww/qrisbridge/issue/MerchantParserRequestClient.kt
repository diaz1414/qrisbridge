package id.my.diaww.qrisbridge.issue

import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONObject
import java.io.IOException
import java.util.concurrent.TimeUnit

data class MerchantParserRequestInfo(
    val appVersion: String,
    val androidVersion: String,
    val merchantAppName: String,
    val packageName: String,
    val debugPayload: String,
    val expectedDetails: String = "",
    val contact: String = "",
)

sealed interface MerchantParserRequestResult {
    data class Success(val id: Int) : MerchantParserRequestResult
    data class Failure(
        val reason: Reason,
        val detail: String = "",
    ) : MerchantParserRequestResult {
        enum class Reason {
            UnexpectedResponse,
            /** [detail] is the error text the server returned. */
            ServerMessage,
            /** [detail] is the HTTP status code. */
            ServerHttp,
            Unreachable,
        }
    }
}

class MerchantParserRequestClient(
    private val endpoint: String = ENDPOINT,
) {
    private val client = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)
        .writeTimeout(15, TimeUnit.SECONDS)
        .readTimeout(20, TimeUnit.SECONDS)
        .callTimeout(30, TimeUnit.SECONDS)
        .build()

    fun submit(info: MerchantParserRequestInfo): MerchantParserRequestResult {
        // Disabled external upload to original endpoint (qrishook.pages.dev)
        return MerchantParserRequestResult.Failure(
            MerchantParserRequestResult.Failure.Reason.ServerMessage,
            "Pengiriman payload debug ke server eksternal dinonaktifkan.",
        )
    }

    companion object {
        const val ENDPOINT = "https://diaww.my.id/api/merchant-request"
        private val JSON = "application/json; charset=utf-8".toMediaType()

        fun buildBody(info: MerchantParserRequestInfo): String {
            return JSONObject()
                .put("merchantAppName", info.merchantAppName)
                .put("packageName", info.packageName)
                .put("expectedDetails", info.expectedDetails.trim())
                .put("contact", info.contact.trim())
                .put("debugPayload", info.debugPayload)
                .put("appVersion", info.appVersion)
                .put("androidVersion", info.androidVersion)
                .toString()
        }
    }
}
