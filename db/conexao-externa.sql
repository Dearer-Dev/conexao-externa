CREATE DATABASE estacionamento;
USE estacionamento;


CREATE TABLE Proprietario (
    CPF VARCHAR(14) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    endereco VARCHAR(150),
    telefone VARCHAR(20),
    email VARCHAR(100),
    genero VARCHAR(20),

    PRIMARY KEY (CPF)
);


CREATE TABLE Vaga (
    id_vaga INT NOT NULL AUTO_INCREMENT,
    tipo VARCHAR(30),
    status VARCHAR(20),

    PRIMARY KEY (id_vaga)
);


CREATE TABLE Veiculo (
    placa VARCHAR(10) NOT NULL,
    modelo VARCHAR(50),
    ano INT,
    cor VARCHAR(30),
    tipo VARCHAR(30),
    marca VARCHAR(50),
    cpf_proprietario VARCHAR(14),

    PRIMARY KEY (placa),

    CONSTRAINT fk_veiculo_proprietario
    FOREIGN KEY (cpf_proprietario)
    REFERENCES Proprietario(CPF)
);


CREATE TABLE Registro (
    codigo INT NOT NULL AUTO_INCREMENT,
    dataEntrada DATE,
    horarioEntrada TIME,
    dataSaida DATE,
    horarioSaida TIME,
    status VARCHAR(20),

    id_proprietario VARCHAR(14),
    id_vaga INT,
    placa_veiculo VARCHAR(10),

    PRIMARY KEY (codigo),

    CONSTRAINT fk_registro_proprietario
    FOREIGN KEY (id_proprietario)
    REFERENCES Proprietario(CPF),

    CONSTRAINT fk_registro_vaga
    FOREIGN KEY (id_vaga)
    REFERENCES Vaga(id_vaga),

    CONSTRAINT fk_registro_veiculo
    FOREIGN KEY (placa_veiculo)
    REFERENCES Veiculo(placa)
);


INSERT INTO Proprietario
(CPF, nome, endereco, telefone, email, genero)
VALUES
('11111111111', 'Henrique Ferreira', 'Rua A', '11999990001', 'henrique@gmail.com', 'Masculino'),
('22222222222', 'Mariana Souza', 'Rua B', '11999990002', 'mariana@gmail.com', 'Feminino'),
('33333333333', 'Carlos Lima', 'Rua C', '11999990003', 'carlos@gmail.com', 'Masculino'),
('44444444444', 'Juliana Alves', 'Rua D', '11999990004', 'juliana@gmail.com', 'Feminino'),
('55555555555', 'Pedro Santos', 'Rua E', '11999990005', 'pedro@gmail.com', 'Masculino');



INSERT INTO Veiculo
(placa, modelo, ano, cor, tipo, marca, cpf_proprietario)
VALUES
('ABC1A11', 'Civic', 2020, 'Preto', 'Carro', 'Honda', '11111111111'),
('DEF2B22', 'Corolla', 2021, 'Branco', 'Carro', 'Toyota', '22222222222'),
('GHI3C33', 'CG 160', 2019, 'Vermelha', 'Moto', 'Honda', '33333333333'),
('JKL4D44', 'Onix', 2022, 'Prata', 'Carro', 'Chevrolet', '44444444444'),
('MNO5E55', 'HB20', 2023, 'Azul', 'Carro', 'Hyundai', '55555555555');



INSERT INTO Vaga (tipo, status)
VALUES
('Carro', 'Livre'),
('Carro', 'Ocupada'),
('Moto', 'Livre'),
('Moto', 'Ocupada'),
('Carro', 'Livre'),
('Carro', 'Livre'),
('Moto', 'Livre'),
('Carro', 'Ocupada'),
('Moto', 'Livre'),
('Carro', 'Livre');


INSERT INTO Registro
(dataEntrada, horarioEntrada, dataSaida, horarioSaida, status,
id_proprietario, id_vaga, placa_veiculo)
VALUES
('2026-05-17', '08:00:00', '2026-05-17', '10:00:00', 'Finalizado',
'11111111111', 1, 'ABC1A11'),

('2026-05-17', '09:30:00', NULL, NULL, 'Ativo',
'22222222222', 2, 'DEF2B22'),

('2026-05-17', '07:45:00', '2026-05-17', '11:15:00', 'Finalizado',
'33333333333', 3, 'GHI3C33'),

('2026-05-17', '12:00:00', NULL, NULL, 'Ativo',
'44444444444', 4, 'JKL4D44'),

('2026-05-17', '13:20:00', NULL, NULL, 'Ativo',
'55555555555', 5, 'MNO5E55'),

('2026-05-18', '08:15:00', NULL, NULL, 'Ativo',
'11111111111', 6, 'ABC1A11'),

('2026-05-18', '09:00:00', '2026-05-18', '12:00:00', 'Finalizado',
'22222222222', 7, 'DEF2B22'),

('2026-05-18', '14:30:00', NULL, NULL, 'Ativo',
'33333333333', 8, 'GHI3C33');
show tables;

-- =========================================
-- PROPRIETARIO
-- =========================================

-- Buscar todos
SELECT * FROM Proprietario;

-- Buscar específico
SELECT * FROM Proprietario
WHERE CPF = '11111111111';

-- Inserir
INSERT INTO Proprietario
VALUES
(
    '66666666666',
    'Lucas Mendes',
    'Rua F',
    '11999998888',
    'lucas@gmail.com',
    'Masculino'
);

-- Atualizar
UPDATE Proprietario
SET telefone = '11988887777'
WHERE CPF = '11111111111';

-- Deletar
DELETE FROM Proprietario
WHERE CPF = '55555555555';



-- =========================================
-- VEICULO
-- =========================================

-- Buscar todos
SELECT * FROM Veiculo;

-- Buscar específico
SELECT * FROM Veiculo
WHERE placa = 'ABC1A11';

-- Atualizar
UPDATE Veiculo
SET cor = 'Cinza'
WHERE placa = 'ABC1A11';

-- Deletar
DELETE FROM Veiculo
WHERE placa = 'MNO5E55';



-- =========================================
-- VAGA
-- =========================================

-- Buscar todas
SELECT * FROM Vaga;

-- Buscar específica
SELECT * FROM Vaga
WHERE id_vaga = 1;

-- Atualizar
UPDATE Vaga
SET status = 'Ocupada'
WHERE id_vaga = 1;

-- Deletar
DELETE FROM Vaga
WHERE id_vaga = 10;



-- =========================================
-- REGISTRO
-- =========================================

-- Buscar todos
SELECT * FROM Registro;

-- Buscar específico
SELECT * FROM Registro
WHERE codigo = 1;

-- Atualizar
UPDATE Registro
SET status = 'Finalizado'
WHERE codigo = 2;

-- Deletar
DELETE FROM Registro
WHERE codigo = 8;

show tables;