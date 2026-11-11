
-- Criação da tabela de membros
CREATE TABLE IF NOT EXISTS membros (

    -- Identificação
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    cpf TEXT NOT NULL UNIQUE,
    data_nascimento TEXT NOT NULL,

    -- Informações pessoais
    sexo TEXT NOT NULL CHECK (sexo IN ('M', 'F')),
    estado_civil TEXT NOT NULL CHECK (
        estado_civil IN (
            'solteiro',
            'casado',
            'divorciado',
            'viuvo',
            'separado',
            'uniao_estavel'
        )
    ),

    -- Endereço
    rua TEXT NOT NULL,
    numero TEXT NOT NULL,
    bairro TEXT NOT NULL,

    -- Informações sobre a igreja
    tempo_igreja INTEGER NOT NULL CHECK (tempo_igreja >= 0),
    participa_celula INTEGER NOT NULL DEFAULT 0
        CHECK (participa_celula IN (0, 1)),

    -- Informações familiares
    moradores_residencia INTEGER NOT NULL
        CHECK (moradores_residencia >= 1),

    tem_filhos INTEGER NOT NULL DEFAULT 0
        CHECK (tem_filhos IN (0, 1)),

    quantidade_filhos INTEGER NOT NULL DEFAULT 0
        CHECK (quantidade_filhos >= 0),

    -- Datas de controle
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Regras de consistência
    CHECK (
        length(cpf) = 11
        AND cpf NOT GLOB '*[^0-9]*'
    ),

    CHECK (
        (tem_filhos = 1 AND quantidade_filhos > 0)
        OR
        (tem_filhos = 0 AND quantidade_filhos = 0)
    )
);
