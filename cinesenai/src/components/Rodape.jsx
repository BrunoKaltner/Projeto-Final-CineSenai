import "./Rodape.css"

export const Rodape = () => {

    return (
        <footer className="rodape">
            &copy; {new Date().getFullYear()} CineSenai. Todos os direitos reservados.
        </footer>
    )
}