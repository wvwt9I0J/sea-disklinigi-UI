package middleware

import (
	"compress/gzip"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"strconv"
	"strings"
	"time"
)

type gzipResponseWriter struct {
	io.Writer
	http.ResponseWriter
}

func (w *gzipResponseWriter) Write(b []byte) (int, error) {
	return w.Writer.Write(b)
}

func Optimize(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Accept, X-Request-ID")
		w.Header().Set("X-Powered-By", "Sea-Go-Engine/1.25")
		w.Header().Set("X-Content-Type-Options", "nosniff")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}

		if strings.Contains(r.Header.Get("Accept-Encoding"), "gzip") {
			w.Header().Set("Content-Encoding", "gzip")
			w.Header().Add("Vary", "Accept-Encoding")
			gz, err := gzip.NewWriterLevel(w, gzip.BestSpeed)
			if err == nil {
				defer gz.Close()
				next.ServeHTTP(&gzipResponseWriter{Writer: gz, ResponseWriter: w}, r)
				return
			}
		}

		next.ServeHTTP(w, r)
	})
}

func WriteJSONWithETag(w http.ResponseWriter, r *http.Request, payload []byte, cacheControl string, start time.Time) {
	sum := sha256.Sum256(payload)
	etag := `"` + hex.EncodeToString(sum[:12]) + `"`

	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("ETag", etag)
	w.Header().Set("Cache-Control", cacheControl)
	w.Header().Set("X-Go-Runtime-Us", strconv.FormatInt(time.Since(start).Microseconds(), 10))

	if match := r.Header.Get("If-None-Match"); match == etag {
		w.WriteHeader(http.StatusNotModified)
		return
	}

	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(payload)
}