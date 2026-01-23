import "./LoginBody.css"
import Tenis1 from "../../assets/tenis1.png"
import Tenis2 from "../../assets/tenis2.png"
import FacebookGmail from "../../assets/facebookGmail.png"

function LoginBody() {
  return (
    <>
        <section id="login-body">
            <div id="login-form">
                <div id="login-titles">
                    <h1>Acesse sua conta</h1>
                    <p>Novo cliente? então registre-se <a href="">aqui</a></p>
                </div>
                <div id="login-inputs">
                    <label>Login *</label>
                    <input type="text" placeholder="Insira seu login ou email" />
                    <label>Senha *</label>
                    <input type="text" placeholder="Insira sua senha" />
                    <a href="">Esqueci minha senha</a>
                    <button>Acessar Conta</button>
                </div>
                <div>
                    <p>Ou faça login como</p>
                    <img src={FacebookGmail}/>
                </div>
            </div>
            <div id="div-tenis">
                <img src={Tenis1} alt="" />
                <img src={Tenis2} alt="" />
            </div>
        </section>
    </>
  )
}

export default LoginBody