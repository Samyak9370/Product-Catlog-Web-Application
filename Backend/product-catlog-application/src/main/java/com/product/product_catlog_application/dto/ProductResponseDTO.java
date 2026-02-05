package com.product.product_catlog_application.dto;

import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductResponseDTO{
private Long id;
    private String name;
    private Double price;
    private LocalDate date;
    private Boolean damage;
    private String imageName; 
    
}
