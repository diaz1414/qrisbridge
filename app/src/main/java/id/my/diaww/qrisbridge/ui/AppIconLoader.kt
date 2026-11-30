package id.my.diaww.qrisbridge.ui

import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.util.LruCache
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.produceState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.core.graphics.drawable.toBitmap
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

object AppIconLoader {
    private val iconCache = LruCache<String, ImageBitmap>(200)

    suspend fun loadIcon(packageManager: PackageManager, packageName: String): ImageBitmap? {
        synchronized(iconCache) {
            iconCache.get(packageName)?.let { return it }
        }

        return withContext(Dispatchers.IO) {
            try {
                val drawable = packageManager.getApplicationIcon(packageName)
                val width = drawable.intrinsicWidth.takeIf { it > 0 } ?: 96
                val height = drawable.intrinsicHeight.takeIf { it > 0 } ?: 96
                val bitmap = drawable.toBitmap(
                    width = width.coerceIn(48, 128),
                    height = height.coerceIn(48, 128),
                    config = Bitmap.Config.ARGB_8888,
                )
                val imageBitmap = bitmap.asImageBitmap()
                synchronized(iconCache) {
                    iconCache.put(packageName, imageBitmap)
                }
                imageBitmap
            } catch (_: Exception) {
                null
            }
        }
    }
}

@Composable
fun AsyncAppIcon(
    packageName: String,
    label: String,
    modifier: Modifier = Modifier.size(40.dp),
) {
    val context = LocalContext.current
    val packageManager = context.packageManager

    val iconState = produceState<ImageBitmap?>(initialValue = null, packageName) {
        value = AppIconLoader.loadIcon(packageManager, packageName)
    }

    val icon = iconState.value
    if (icon != null) {
        Image(
            bitmap = icon,
            contentDescription = label,
            modifier = modifier.clip(RoundedCornerShape(8.dp)),
        )
    } else {
        val initial = label.firstOrNull()?.uppercaseChar()?.toString() ?: "?"
        Box(
            modifier = modifier
                .clip(RoundedCornerShape(8.dp))
                .background(MaterialTheme.colorScheme.primaryContainer),
            contentAlignment = Alignment.Center,
        ) {
            Text(
                text = initial,
                style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.onPrimaryContainer,
            )
        }
    }
}
