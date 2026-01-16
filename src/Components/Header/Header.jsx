import Logo from "../../assets/logo.png"
import "./Header.css"
function Header() {
  return (
    <>
        <section id="header">
          <div id="logo">
            <img src={Logo} alt="" />
          </div>
          <div id="input-container">
            <input type="text"  placeholder="Pesquisar produto..."/>
            <i class="fa-solid fa-magnifying-glass"></i>
          </div>
          <div id="register-container">
            <div id="enter-container">
              <a href="">Cadastre-se</a>
              <button>Entrar</button>
            </div>
            <div>
              <i id="cart" class="fa-solid fa-cart-arrow-down"></i>
            </div>
          </div>
        </section>
    </>
  )
}

export default Header