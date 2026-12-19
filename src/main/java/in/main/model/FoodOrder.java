package in.main.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "orders")
public class FoodOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Customer name is required")
    @Size(max = 100, message = "Name must be at most 100 characters")
    @Column(nullable = false, length = 100)
    private String customerName;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "\\d{10}", message = "Phone must be exactly 10 digits")
    @Column(nullable = false, length = 10)
    private String phone;

    @NotBlank(message = "Address is required")
    @Size(max = 255, message = "Address must be at most 255 characters")
    @Column(nullable = false)
    private String address;

    @NotBlank(message = "Items are required")
    @Size(max = 500, message = "Items must be at most 500 characters")
    @Column(nullable = false, length = 500)
    private String items;

    @NotNull(message = "Total amount is required")
    @Positive(message = "Total amount must be greater than 0")
    @Column(nullable = false)
    private Double totalAmount;

    @Column(nullable = false, length = 20)
    private String status = "PLACED";

    private LocalDateTime createdAt;

    @PrePersist
    void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public FoodOrder() {
    }

    public Long getId() { 
    	return id; 
    	}
    
    public void setId(Long id) { 
    	this.id = id; 
    	}

    public String getCustomerName() { 
    	return customerName; 
    	}
    
    public void setCustomerName(String customerName) { 
    	this.customerName = customerName; 
    	}

    public String getPhone() { 
    	return phone; 
    	}
    
    public void setPhone(String phone) { 
    	this.phone = phone; 
    	}

    public String getAddress() { 
    	return address; 
    	}
    
    public void setAddress(String address) { 
    	this.address = address; 
    	}

    public String getItems() { 
    	return items; 
    	}
    
    public void setItems(String items) { 
    	this.items = items; 
    	}

    public Double getTotalAmount() { 
    	return totalAmount; 
    	}
    
    public void setTotalAmount(Double totalAmount) { 
    	this.totalAmount = totalAmount; 
    	}

    public String getStatus() { 
    	return status; 
    	}
    
    public void setStatus(String status) { 
    	this.status = status;
    	}

    public LocalDateTime getCreatedAt() {
    	return createdAt;
    	}
    
    public void setCreatedAt(LocalDateTime createdAt) { 
    	this.createdAt = createdAt; 
    	}
}

