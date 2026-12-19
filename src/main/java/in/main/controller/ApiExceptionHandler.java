package in.main.controller;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class ApiExceptionHandler {
	
	 @ExceptionHandler(MethodArgumentNotValidException.class)
	    public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
	        Map<String, String> details = new LinkedHashMap<>();
	        ex.getBindingResult().getFieldErrors()
	                .forEach(error -> details.put(error.getField(), error.getDefaultMessage()));

	        Map<String, Object> body = new LinkedHashMap<>();
	        body.put("status", 400);
	        body.put("error", "Validation failed");
	        body.put("details", details);
	        return ResponseEntity.badRequest().body(body);
	    }

}
