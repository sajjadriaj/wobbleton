package app.wobbleton;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

/** Full-screen window onto the game files packed inside this app. */
public class Main extends Activity {
    /** Reserved by Google for in-app files; it never exists on the internet. */
    private static final String HOST = "https://appassets.androidplatform.net/";
    private static final Map<String, String> TYPES = new HashMap<>();
    static {
        TYPES.put("html", "text/html"); TYPES.put("js", "text/javascript"); TYPES.put("png", "image/png");
        TYPES.put("mp3", "audio/mpeg"); TYPES.put("ogg", "audio/ogg"); TYPES.put("webp", "image/webp"); TYPES.put("ttf", "font/ttf");
    }
    private WebView web;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        web = new WebView(this);
        WebSettings set = web.getSettings();
        set.setJavaScriptEnabled(true);
        set.setDomStorageEnabled(true);
        set.setMediaPlaybackRequiresUserGesture(false);
        set.setTextZoom(100);
        set.setAllowFileAccess(false);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setLongClickable(false);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                String url = r.getUrl().toString();
                if (!url.startsWith(HOST)) return new WebResourceResponse("text/plain", "utf-8", null);
                String path = r.getUrl().getPath().substring(1), type = TYPES.get(path.substring(path.lastIndexOf('.') + 1));
                try {
                    return new WebResourceResponse(type == null ? "text/plain" : type, type != null && type.startsWith("text") ? "utf-8" : null, getAssets().open(path));
                } catch (IOException missing) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, null);
                }
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return true; }
        });
        setContentView(web);
        web.loadUrl(HOST + "index.html");
    }

    private void fullScreen() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
    @Override public void onWindowFocusChanged(boolean has) { super.onWindowFocusChanged(has); if (has) fullScreen(); }
    @Override protected void onPause() { super.onPause(); web.onPause(); web.pauseTimers(); }
    @Override protected void onResume() { super.onResume(); web.resumeTimers(); web.onResume(); fullScreen(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
    /** Inside a game: go home. On the home screen: leave the app. */
    @Override public void onBackPressed() { web.evaluateJavascript("back()", new ValueCallback<String>() {
        @Override public void onReceiveValue(String handled) { if (!"true".equals(handled)) moveTaskToBack(true); }
    }); }
}
