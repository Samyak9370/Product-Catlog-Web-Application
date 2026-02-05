package com.product.product_catlog_application.dto;

import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductCreateRequest {
    private String name;
    private Double price;
    private LocalDate date;
    private Boolean damage;
}
