import { useEffect, useState } from "react";

export const Teste = () => {
    const [contagem, setContagem] = useState(0);

    useEffect(() => {
        console.log('Efeito rodou! contagem=', contagem);
    }, []);

    return <button onClick={() => setContagem(contagem + 1)}>Cliques: {contagem}</button>;
}