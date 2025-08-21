//RI1  Gabriel Kodato Faria

const personagem = {
    nome : 'Steve rogers',
    codinome : 'Capitão america',
    armaPrincipal: 'Escudo americano',
    armaSecundaria: 'Mjonir',
    velocidade: 85,
    forca: 80,
    resistencia: 80,
    descricao: function () {
        return "Nome do personagem: " + this.nome + '\n'
        + "Codinome do personagem: " + this.codinome + '\n'
        +"Arma principal: " + this.armaPrincipal + '\n'
        +"Arma secundaria: " + this.armaSecundaria + '\n'
        +"Nivel de força: " + this.forca + '\n'
        +"Nivel de velocidade: " + this.velocidade + '\n'
        +"Nivel de resistencia: " + this.velocidade 
    }
}

const personagem2 = {
    nome : 'Tony stark',
    codinome : 'Homem de ferro',
    armaPrincipal: 'Armadura tecnológica',
    armaSecundaria: 'Dispositivos da armadura',
    velocidade: 90,
    forca: 60,
    resistencia: 50,
    descricao: function () {
        return "Nome do personagem: " + this.nome + '\n'
        + "Codinome do personagem: " + this.codinome + '\n'
        +"Arma principal: " + this.armaPrincipal + '\n'
        +"Arma secundaria: " + this.armaSecundaria + '\n'
        +"Nivel de força: " + this.forca + '\n'
        +"Nivel de velocidade: " + this.velocidade + '\n'
        +"Nivel de resistencia: " + this.velocidade 
    }
}

const personagem3 = {
    nome : 'Bruce banner',
    codinome : 'Hulk',
    armaPrincipal: 'Força bruta',
    armaSecundaria: 'Pulo',
    velocidade: 70,
    forca: 95,
    resistencia: 95 ,
    descricao: function () {
        return "Nome do personagem: " + this.nome + '\n'
        + "Codinome do personagem: " + this.codinome + '\n'
        +"Arma principal: " + this.armaPrincipal + '\n'
        +"Arma secundaria: " + this.armaSecundaria + '\n'
        +"Nivel de força: " + this.forca + '\n'
        +"Nivel de velocidade: " + this.velocidade + '\n'
        +"Nivel de resistencia: " + this.velocidade 
    }
}

const personagem4 = {
    nome : 'Tchalla',
    codinome : 'Pantera negra',
    armaPrincipal: 'Conhecimento estratégico/traje vibranium',
    armaSecundaria: 'sentidos aguçados',
    velocidade: 84,
    forca: 55,
    resistencia: 60 ,
    descricao: function () {
        return "Nome do personagem: " + this.nome + '\n'
        + "Codinome do personagem: " + this.codinome + '\n'
        +"Arma principal: " + this.armaPrincipal + '\n'
        +"Arma secundaria: " + this.armaSecundaria + '\n'
        +"Nivel de força: " + this.forca + '\n'
        +"Nivel de velocidade: " + this.velocidade + '\n'
        +"Nivel de resistencia: " + this.velocidade 
    }
}

const personagem5 = {
    nome : 'Thor Odinson',
    codinome : 'Thor',
    armaPrincipal: 'Mjonir',
    armaSecundaria: 'Martelo do THor',
    velocidade: 90,
    forca: 90,
    resistencia: 80,
    descricao: function () {
        return "Nome do personagem: " + this.nome + '\n'
        + "Codinome do personagem: " + this.codinome + '\n'
        +"Arma principal: " + this.armaPrincipal + '\n'
        +"Arma secundaria: " + this.armaSecundaria + '\n'
        +"Nivel de força: " + this.forca + '\n'
        +"Nivel de velocidade: " + this.velocidade + '\n'
        +"Nivel de resistencia: " + this.velocidade 
    }
}

const personagem6 = {
    nome : 'Natasha romanoff',
    codinome : 'Viuva Negra',
    armaPrincipal: 'Bastões',
    armaSecundaria: 'Pistola',
    velocidade: 70,
    forca: 40,
    resistencia: 50,
    descricao: function () {
        return "Nome do personagem: " + this.nome + '\n'
        + "Codinome do personagem: " + this.codinome + '\n'
        +"Arma principal: " + this.armaPrincipal + '\n'
        +"Arma secundaria: " + this.armaSecundaria + '\n'
        +"Nivel de força: " + this.forca + '\n'
        +"Nivel de velocidade: " + this.velocidade + '\n'
        +"Nivel de resistencia: " + this.velocidade 
    }
}

const personagem7 = {
    nome : 'Xu Shang CHi',
    codinome : 'Shang Chi',
    armaPrincipal: 'Os dez aneis',
    armaSecundaria: 'Nunchakus, bastões',
    velocidade: 85,
    forca: 70,
    resistencia: 50,
    descricao: function () {
        return "Nome do personagem: " + this.nome + '\n'
        + "Codinome do personagem: " + this.codinome + '\n'
        +"Arma principal: " + this.armaPrincipal + '\n'
        +"Arma secundaria: " + this.armaSecundaria + '\n'
        +"Nivel de força: " + this.forca + '\n'
        +"Nivel de velocidade: " + this.velocidade + '\n'
        +"Nivel de resistencia: " + this.velocidade 
    }
}


const personagem8 = {
    nome : 'Thanos',
    codinome : 'Thanos',
    armaPrincipal: 'Manopla',
    armaSecundaria: 'Força bruta',
    velocidade: 70,
    forca: 100,
    resistencia: 100,
    descricao: function () {
        return "Nome do personagem: " + this.nome + '\n'
        + "Codinome do personagem: " + this.codinome + '\n'
        +"Arma principal: " + this.armaPrincipal + '\n'
        +"Arma secundaria: " + this.armaSecundaria + '\n'
        +"Nivel de força: " + this.forca + '\n'
        +"Nivel de velocidade: " + this.velocidade + '\n'
        +"Nivel de resistencia: " + this.velocidade 
    }
}


const todospersonagens = [personagem, personagem2, personagem3, personagem4, personagem5, personagem6, personagem7, personagem8]

for (let i = 0; i < todospersonagens.length; i++) {
    for (let j = i + 1; j < todospersonagens.length; j++) {
        let per_1 = todospersonagens[i];
        let per_2 = todospersonagens[j];

        let per_1_pontos = 0;
        let per_2_pontos = 0;

        //velocidade
        if (per_1.velocidade > per_2.velocidade) {
            per_1_pontos += 1;
        } else if (per_2.velocidade > per_1.velocidade) {
            per_2_pontos += 1;
        }

        // força
        if (per_1.forca > per_2.forca) {
            per_1_pontos += 1;
        } else if (per_2.forca > per_1.forca) {
            per_2_pontos += 1;
        }

        // resistência
        if (per_1.resistencia > per_2.resistencia) {
            per_1_pontos += 1;
        } else if (per_2.resistencia > per_1.resistencia) {
            per_2_pontos += 1;
        }

        if (per_1_pontos > per_2_pontos) {
            console.log(per_1.codinome + ' ganhou do: ' + per_2.codinome);
        } else if (per_2_pontos > per_1_pontos) {
            console.log(per_2.codinome + ' ganhou do: ' + per_1.codinome);
        } else {
            console.log(per_1.codinome + ' empatou com: ' + per_2.codinome);
        }
    }
}