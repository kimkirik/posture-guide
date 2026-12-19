package com.kimkirik.postureguide;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {
    private static final String OFFLINE_HOST = "posture-guide.local";
    private static final String APP_URL = "https://" + OFFLINE_HOST + "/index.html?apk=1";
    private WebView webView;
    private TextView errorView;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        getWindow().setStatusBarColor(Color.rgb(12, 19, 17));
        getWindow().setNavigationBarColor(Color.rgb(12, 19, 17));

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(12, 19, 17));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(12, 19, 17));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(false);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setTextZoom(100);
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) return null;
                if (!OFFLINE_HOST.equalsIgnoreCase(request.getUrl().getHost())) return null;
                String rawPath = request.getUrl().getPath();
                if (rawPath == null || rawPath.isEmpty() || "/".equals(rawPath)) {
                    rawPath = "/index.html";
                }
                if (rawPath.contains("..")) return null;
                String assetPath = "web" + (rawPath.startsWith("/") ? rawPath : "/" + rawPath);
                String mime = guessMimeType(assetPath);
                boolean isMedia = mime.startsWith("video/") || mime.startsWith("image/");

                try {
                    InputStream stream = getAssets().open(assetPath);
                    if (mime.startsWith("video/")) {
                        byte[] allBytes = readAllBytes(stream);
                        stream.close();
                        int total = allBytes.length;
                        String rangeHeader = null;
                        Map<String, String> reqHeaders = request.getRequestHeaders();
                        if (reqHeaders != null) {
                            for (Map.Entry<String, String> entry : reqHeaders.entrySet()) {
                                if ("range".equalsIgnoreCase(entry.getKey())) {
                                    rangeHeader = entry.getValue();
                                    break;
                                }
                            }
                        }

                        Map<String, String> respHeaders = new HashMap<>();
                        respHeaders.put("Accept-Ranges", "bytes");

                        if (rangeHeader != null && rangeHeader.startsWith("bytes=")) {
                            String spec = rangeHeader.substring(6).split(",")[0].trim();
                            String[] parts = spec.split("-", 2);
                            int start = parts[0].isEmpty() ? 0 : Integer.parseInt(parts[0]);
                            int end = (parts.length > 1 && !parts[1].isEmpty())
                                    ? Integer.parseInt(parts[1])
                                    : (total - 1);
                            if (start < 0) start = 0;
                            if (end >= total) end = total - 1;
                            if (start > end) {
                                return new WebResourceResponse(mime, null, 416, "Range Not Satisfiable", respHeaders, new ByteArrayInputStream(new byte[0]));
                            }
                            int len = end - start + 1;
                            respHeaders.put("Content-Range", "bytes " + start + "-" + end + "/" + total);
                            respHeaders.put("Content-Length", String.valueOf(len));
                            return new WebResourceResponse(mime, null, 206, "Partial Content", respHeaders, new ByteArrayInputStream(allBytes, start, len));
                        }

                        respHeaders.put("Content-Length", String.valueOf(total));
                        return new WebResourceResponse(mime, null, 200, "OK", respHeaders, new ByteArrayInputStream(allBytes));
                    }

                    return new WebResourceResponse(mime, isMedia ? null : "UTF-8", stream);
                } catch (IOException | NumberFormatException e) {
                    return null;
                }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) {
                    webView.setVisibility(View.GONE);
                    errorView.setVisibility(View.VISIBLE);
                }
            }
        });

        errorView = new TextView(this);
        errorView.setText("자세 교정 가이드를 불러오지 못했어요.\n화면을 터치해 다시 시도해 주세요.");
        errorView.setTextColor(Color.rgb(238, 245, 242));
        errorView.setTextSize(18);
        errorView.setGravity(17);
        errorView.setPadding(48, 24, 48, 24);
        errorView.setVisibility(View.GONE);
        errorView.setOnClickListener(v -> loadApp());

        root.addView(webView, new FrameLayout.LayoutParams(-1, -1));
        root.addView(errorView, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        loadApp();
    }

    private byte[] readAllBytes(InputStream is) throws IOException {
        ByteArrayOutputStream buffer = new ByteArrayOutputStream();
        byte[] data = new byte[16384];
        int nRead;
        while ((nRead = is.read(data, 0, data.length)) != -1) {
            buffer.write(data, 0, nRead);
        }
        return buffer.toByteArray();
    }

    private void loadApp() {
        errorView.setVisibility(View.GONE);
        webView.setVisibility(View.VISIBLE);
        webView.loadUrl(APP_URL);
    }

    private String guessMimeType(String path) {
        String lower = path.toLowerCase();
        if (lower.endsWith(".html")) return "text/html";
        if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "application/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".mp4")) return "video/mp4";
        if (lower.endsWith(".webm")) return "video/webm";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".json")) return "application/json";
        return "application/octet-stream";
    }
}
