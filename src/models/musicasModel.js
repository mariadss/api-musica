//if (indice === -1) return false;  
let musicas = [
    { 
        id: 1, 
        nomemusica: 'La MuDANZA', 
        autor: 'Bad Bunny', 
        link: 'https://www.youtube.com/watch?v=9q0K1g7s4zQ' 
    },
    { 
        id: 2, 
        nomemusica: 'DTmF', 
        autor: 'Bad Bunny', 
        link: 'https://www.youtube.com/watch?v=8kX1rK9pK0M' 
    },
    { 
        id: 3, 
        nomemusica: 'MONACO', 
        autor: 'Bad Bunny', 
        link: 'https://www.youtube.com/watch?v=ba4xxZGS7GU' 
    },
    { 
        id: 4, 
        nomemusica: 'Baile en la Luna', 
        autor: 'Bad Bunny', 
        link: 'https://www.youtube.com/watch?v=RpY7N29MDxM' 
    }
];
let proximoId = 5;

// GET
function listarTodos() {
    return musicas;
}

function buscarPorId(id) {
    return musicas.find(p => p.id === id);
}


function buscarPorNome(nome) {
    return musicas.find(m => 
        m.nomemusica.toLowerCase().includes(nome.toLowerCase())
    );
}


//post
function criar(dados) {
    const novaMusica = {
        id: proximoId++,
        nomemusica: dados.nomemusica,
        autor: dados.autor,
        link: dados.link
    };
    musicas.push(novaMusica);
    return novaMusica;
}

// Put
function atualizar(id, dados) {
    const indice = musicas.findIndex(p => p.id === id);
    if (indice === -1) return null;
    
    musicas[indice] = {
        id,
        nomemusica: dados.nomemusica,
        autor: dados.autor,
        link: dados.link
    };
    return musicas[indice];
}

// delete
function deletar(id) {
    const indice = musicas.findIndex(p => p.id === id);
    if (indice === -1) return false;
    musicas.splice(indice, 1);
    return true;
}

// EXPORTAR 
module.exports = {
    listarTodos,
    buscarPorId,
    buscarPorNome,
    criar,
    atualizar,
    deletar
};
