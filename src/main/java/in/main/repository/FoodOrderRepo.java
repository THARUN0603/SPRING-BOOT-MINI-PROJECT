package in.main.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import in.main.model.FoodOrder;

@Repository
public interface FoodOrderRepo extends JpaRepository<FoodOrder,Long>{

}
