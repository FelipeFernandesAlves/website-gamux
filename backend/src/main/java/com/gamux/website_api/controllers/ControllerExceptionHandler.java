package com.gamux.website_api.controllers;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import com.gamux.website_api.exceptions.EmailAlreadyExistsException;
import com.gamux.website_api.exceptions.UsernameAlreadyExistsException;

@RestControllerAdvice 
public class ControllerExceptionHandler extends ResponseEntityExceptionHandler {

	@ExceptionHandler(UsernameAlreadyExistsException.class)
	public ResponseEntity<ProblemDetail> handleUsernameAlreadyExists(UsernameAlreadyExistsException ex) {
		ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.CONFLICT);
		problemDetail.setTitle("User already exists");
		problemDetail.setDetail(ex.getMessage());
		problemDetail.setProperty("fields", Map.of("username", "Esse username já está em uso. Por favor, escolha outro."));
		return ResponseEntity.status(HttpStatus.CONFLICT).body(problemDetail);
	}

	@ExceptionHandler(EmailAlreadyExistsException.class)
	public ResponseEntity<ProblemDetail> handleEmailAlreadyExists(EmailAlreadyExistsException ex) {
		ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.CONFLICT);
		problemDetail.setTitle("User already exists");
		problemDetail.setDetail(ex.getMessage());
		problemDetail.setProperty("fields", Map.of("email", "Esse email já está em uso. Por favor, escolha outro."));
		return ResponseEntity.status(HttpStatus.CONFLICT).body(problemDetail);
	}

	@ExceptionHandler(AccessDeniedException.class)
	public ResponseEntity<ProblemDetail> handleForbidden(AccessDeniedException ex) {
		ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.FORBIDDEN);
		problemDetail.setTitle("Access denied");
		problemDetail.setDetail(ex.getMessage());
		return ResponseEntity.status(HttpStatus.FORBIDDEN).body(problemDetail);
	}		

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ProblemDetail> handleGlobalException(Exception ex) {
        ProblemDetail problemDetail = ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);
        problemDetail.setTitle("An unexpected error occurred");
        problemDetail.setDetail(ex.getMessage());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(problemDetail);
    }
}
