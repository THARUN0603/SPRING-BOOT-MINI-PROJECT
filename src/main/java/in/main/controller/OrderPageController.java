package in.main.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import in.main.model.FoodOrder;
import in.main.service.FoodOrderService;

import jakarta.validation.Valid;

@Controller
public class OrderPageController {

    private final FoodOrderService service;

    public OrderPageController(FoodOrderService service) {
        this.service = service;
    }

    @GetMapping("/order")
    public String showForm(Model model) {
        model.addAttribute("order", new FoodOrder());
        return "order-form";
    }

    @PostMapping("/order")
    public String submitForm(@Valid @ModelAttribute("order") FoodOrder order,
                             BindingResult result,RedirectAttributes redirect) {
        if (result.hasErrors()) {
            return "order-form";
        }
        service.create(order);
        redirect.addFlashAttribute("message", "Order placed successfully!");
        return "redirect:/orders";
    }

    @GetMapping("/orders")
    public String listOrders(Model model) {
        model.addAttribute("orders", service.getAll());
        return "orders";
    }

    @PostMapping("/orders/{id}/delete")
    public String deleteOrder(@PathVariable Long id, RedirectAttributes redirect) {
        service.delete(id);
        redirect.addFlashAttribute("message", "Order " + id + " deleted.");
        return "redirect:/orders";
    }
}
