package logger

import (
	"io"
	"log"
)

const (
	InfoLogger  = "info"
	ErrorLogger = "error"
)

type Logger struct {
	infoLogger  *log.Logger
	errorLogger *log.Logger
}

func NewLogger(out io.Writer) *Logger {
	return &Logger{
		infoLogger:  log.New(out, "INFO: ", log.Ldate|log.Ltime|log.Lshortfile),
		errorLogger: log.New(out, "ERROR: ", log.Ldate|log.Ltime|log.Lshortfile),
	}
}

func (l *Logger) Info(v ...any) {
	l.infoLogger.Println(v...)
}

func (l *Logger) Error(v ...any) {
	l.errorLogger.Println(v...)
}
