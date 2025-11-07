import test from "@playwright/test";
import PaginaLogin from "./page-objects/paginaLogin";

test.describe("Página de Login", () => {
        test("Deve conseguir fazer login com email e senha válidos", async ({ page }) => { 
            const paginaLogin = new PaginaLogin(page);

            await paginaLogin.visitar();
            await paginaLogin.fazerLogin('bruno_hdias@hotmail.com', '123456');
            await paginaLogin.loginFeitoComSucesso ();
    });

     /*test("Não deve conseguir fazer login com email inválido", async ({ page }) => {
    const paginaLogin = new PaginaLogin(page);

        await paginaLogin.visitar();
        await paginaLogin.fazerLogin('antonio.errado@alura.com', '123456');
        await paginaLogin.estaMostrandoMensagemDeErro('Você não está autorizado a acessar este recurso');
     });

      test("Não deve conseguir fazer login com email formato inválido", async ({ page }) => {
    const paginaLogin = new PaginaLogin(page);

        await paginaLogin.visitar();
        await paginaLogin.fazerLogin('antonio.errado.alura.com', '123456');
        await paginaLogin.naoEstaMostrandoBotaoLoginVisivel();
     }); */


});