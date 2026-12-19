package in.main.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import in.main.model.FoodOrder;
import in.main.repository.FoodOrderRepo;

@Service
public class FoodOrderService {

	private final FoodOrderRepo repo;

    public FoodOrderService(FoodOrderRepo repo) {
        this.repo = repo;
    }

    // CREATE
    public FoodOrder create(FoodOrder order) {
        order.setId(null);                       
        order.setStatus("PLACED");
        return repo.save(order);
    }

    // READ (all, newest first)
    public List<FoodOrder> getAll() {
        return repo.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    // READ (one)
    public FoodOrder getById(Long id) {
        return repo.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found with id " + id));
    }

    // UPDATE
    public FoodOrder update(Long id, FoodOrder input) {
        FoodOrder existing = getById(id);
        existing.setCustomerName(input.getCustomerName());
        existing.setPhone(input.getPhone());
        existing.setAddress(input.getAddress());
        existing.setItems(input.getItems());
        existing.setTotalAmount(input.getTotalAmount());
        if (input.getStatus() != null && !input.getStatus().isBlank()) {
            existing.setStatus(input.getStatus().trim().toUpperCase());
        }
        return repo.save(existing);
    }

    // DELETE
    public void delete(Long id) {
        repo.delete(getById(id));
    }
}
