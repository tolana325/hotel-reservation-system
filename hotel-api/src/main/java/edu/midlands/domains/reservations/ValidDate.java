package edu.midlands.domains.reservations;

import static edu.midlands.constants.StringConstants.DATE_FORMAT_ERROR;
import static java.lang.annotation.ElementType.FIELD;
import static java.lang.annotation.ElementType.PARAMETER;
import static java.lang.annotation.RetentionPolicy.RUNTIME;

import jakarta.validation.Payload;
import java.lang.annotation.Retention;
import java.lang.annotation.Target;

@Target({FIELD, PARAMETER})
@Retention(RUNTIME)
public @interface ValidDate {

  String message() default DATE_FORMAT_ERROR;

  Class<?>[] groups() default {};

  Class<? extends Payload>[] payload() default {};
}
