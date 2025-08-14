import { render, screen, fireEvent } from "@testing-library/react";
import LoginForm from "../Components/LoginForm";

describe("LoginForm", () => {
  test("El botón está deshabilitado al iniciar", () => {
    render(<LoginForm onLogin={() => {}} />);
    expect(screen.getByRole("button", { name: /iniciar sesión/i })).toBeDisabled();
  });

  test("El botón se habilita solo cuando los tres campos están completos", () => {
    render(<LoginForm onLogin={() => {}} />);
    fireEvent.change(screen.getByPlaceholderText(/código de cliente/i), { target: { value: "123" } });
    fireEvent.change(screen.getByPlaceholderText(/usuario/i), { target: { value: "ana" } });
    fireEvent.change(screen.getByPlaceholderText(/contraseña/i), { target: { value: "1234" } });
    expect(screen.getByRole("button", { name: /iniciar sesión/i })).toBeEnabled();
  });

  test("Al hacer clic en el botón habilitado se llama a Login con los valores correctos", () => {
    const mockLogin = jest.fn();
    render(<LoginForm onLogin={mockLogin} />);
    fireEvent.change(screen.getByPlaceholderText(/código de cliente/i), { target: { value: "123" } });
    fireEvent.change(screen.getByPlaceholderText(/usuario/i), { target: { value: "ana" } });
    fireEvent.change(screen.getByPlaceholderText(/contraseña/i), { target: { value: "1234" } });
    fireEvent.click(screen.getByRole("button", { name: /iniciar sesión/i }));
    expect(mockLogin).toHaveBeenCalledWith({ codigo: "123", usuario: "ana", pswd: "1234" });
  });
});
