package edu.midlands.domains.roomtypes;

import static edu.midlands.constants.StringConstants.NAME_VALIDATION_ERROR;
import static edu.midlands.constants.StringConstants.RATE_VALIDATION_ERROR;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

@Entity
public class RoomType {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Size(min = 3, message = NAME_VALIDATION_ERROR)
  private String name;

  private String description;

  @NotNull
  @Positive(message = RATE_VALIDATION_ERROR)
  private BigDecimal rate;

  private boolean active;

  public RoomType(String name, String description, BigDecimal rate, boolean active) {
    this.name = name;
    this.description = description;
    this.rate = rate;
    this.active = active;
  }

  public RoomType() {
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getName() {
    return name;
  }

  public void setName(String roomType) {
    this.name = roomType;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }

  public BigDecimal getRate() {
    return rate;
  }

  public void setRate(BigDecimal rate) {
    this.rate = rate;
  }

  public boolean isActive() {
    return active;
  }

  public void setActive(boolean active) {
    this.active = active;
  }

  @Override
  public boolean equals(Object o) {
    if (this == o) {
      return true;
    }
    if (o == null || getClass() != o.getClass()) {
      return false;
    }

    RoomType roomType = (RoomType) o;

    if (isActive() != roomType.isActive()) {
      return false;
    }
    if (!getName().equals(roomType.getName())) {
      return false;
    }
    if (!getDescription().equals(roomType.getDescription())) {
      return false;
    }
    return getRate().equals(roomType.getRate());
  }

  @Override
  public int hashCode() {
    int result = getDescription().hashCode();
    result = 31 * result + getRate().hashCode();
    result = 31 * result + (isActive() ? 1 : 0);
    return result;
  }

  @Override
  public String toString() {
    return "Room{" +
        "id=" + id +
        ", roomType='" + name + '\'' +
        ", description='" + description + '\'' +
        ", rate=" + rate +
        ", active=" + active +
        '}';
  }
}
