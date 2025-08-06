--
-- PostgreSQL database dump
--

-- Dumped from database version 17.4
-- Dumped by pg_dump version 17.4

-- Started on 2025-08-06 17:00:24

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 226 (class 1259 OID 49192)
-- Name: cartoes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cartoes (
    cartao_id integer NOT NULL,
    numero_cartao character varying(20) NOT NULL,
    cvv character varying(4) NOT NULL,
    validade date NOT NULL,
    nome_cartao character varying(100) NOT NULL
);


ALTER TABLE public.cartoes OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 49191)
-- Name: cartoes_cartao_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cartoes_cartao_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cartoes_cartao_id_seq OWNER TO postgres;

--
-- TOC entry 4857 (class 0 OID 0)
-- Dependencies: 225
-- Name: cartoes_cartao_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cartoes_cartao_id_seq OWNED BY public.cartoes.cartao_id;


--
-- TOC entry 224 (class 1259 OID 49183)
-- Name: enderecos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.enderecos (
    endereco_id integer NOT NULL,
    rua character varying(100) NOT NULL,
    numero integer NOT NULL,
    complemento character varying(100),
    telefone character varying(15) NOT NULL
);


ALTER TABLE public.enderecos OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 49182)
-- Name: enderecos_endereco_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.enderecos_endereco_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.enderecos_endereco_id_seq OWNER TO postgres;

--
-- TOC entry 4858 (class 0 OID 0)
-- Dependencies: 223
-- Name: enderecos_endereco_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.enderecos_endereco_id_seq OWNED BY public.enderecos.endereco_id;


--
-- TOC entry 230 (class 1259 OID 49210)
-- Name: estoque; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.estoque (
    estoque_id integer NOT NULL,
    produto character varying(100) NOT NULL,
    quantidade integer,
    validade date,
    tipo character varying(100) NOT NULL,
    CONSTRAINT estoque_quantidade_check CHECK ((quantidade >= 0))
);


ALTER TABLE public.estoque OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 49209)
-- Name: estoque_estoque_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.estoque_estoque_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.estoque_estoque_id_seq OWNER TO postgres;

--
-- TOC entry 4859 (class 0 OID 0)
-- Dependencies: 229
-- Name: estoque_estoque_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.estoque_estoque_id_seq OWNED BY public.estoque.estoque_id;


--
-- TOC entry 218 (class 1259 OID 49154)
-- Name: formas_pagamento; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.formas_pagamento (
    forma_pagamento_id integer NOT NULL,
    nome character varying(50) NOT NULL
);


ALTER TABLE public.formas_pagamento OWNER TO postgres;

--
-- TOC entry 217 (class 1259 OID 49153)
-- Name: formas_pagamento_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.formas_pagamento_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.formas_pagamento_id_seq OWNER TO postgres;

--
-- TOC entry 4860 (class 0 OID 0)
-- Dependencies: 217
-- Name: formas_pagamento_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.formas_pagamento_id_seq OWNED BY public.formas_pagamento.forma_pagamento_id;


--
-- TOC entry 228 (class 1259 OID 49201)
-- Name: funcionarios; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.funcionarios (
    funcionario_id integer NOT NULL,
    nome character varying(50) NOT NULL,
    cpf character varying(11) NOT NULL,
    funcao character varying(50) NOT NULL,
    salario numeric(10,2) NOT NULL
);


ALTER TABLE public.funcionarios OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 49200)
-- Name: funcionarios_funcionario_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.funcionarios_funcionario_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.funcionarios_funcionario_id_seq OWNER TO postgres;

--
-- TOC entry 4861 (class 0 OID 0)
-- Dependencies: 227
-- Name: funcionarios_funcionario_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.funcionarios_funcionario_id_seq OWNED BY public.funcionarios.funcionario_id;


--
-- TOC entry 220 (class 1259 OID 49163)
-- Name: pagamentos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.pagamentos (
    pagamento_id integer NOT NULL,
    valor numeric(10,2) NOT NULL,
    forma_pagamento_id integer,
    data_pagamento timestamp without time zone NOT NULL,
    cartao_id integer
);


ALTER TABLE public.pagamentos OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 49162)
-- Name: pagamentos_pagamento_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.pagamentos_pagamento_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.pagamentos_pagamento_id_seq OWNER TO postgres;

--
-- TOC entry 4862 (class 0 OID 0)
-- Dependencies: 219
-- Name: pagamentos_pagamento_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.pagamentos_pagamento_id_seq OWNED BY public.pagamentos.pagamento_id;


--
-- TOC entry 222 (class 1259 OID 49175)
-- Name: pedidos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.pedidos (
    pedido_id integer NOT NULL,
    nome_cliente character varying(50),
    sabor character varying(50) NOT NULL,
    quantidade integer,
    data_pedido timestamp without time zone,
    status character varying(50),
    pagamento_id integer,
    endereco_id integer,
    CONSTRAINT pedidos_quantidade_check CHECK ((quantidade > 0))
);


ALTER TABLE public.pedidos OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 49174)
-- Name: pedidos_pedido_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.pedidos_pedido_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.pedidos_pedido_id_seq OWNER TO postgres;

--
-- TOC entry 4863 (class 0 OID 0)
-- Dependencies: 221
-- Name: pedidos_pedido_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.pedidos_pedido_id_seq OWNED BY public.pedidos.pedido_id;


--
-- TOC entry 4675 (class 2604 OID 49195)
-- Name: cartoes cartao_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cartoes ALTER COLUMN cartao_id SET DEFAULT nextval('public.cartoes_cartao_id_seq'::regclass);


--
-- TOC entry 4674 (class 2604 OID 49186)
-- Name: enderecos endereco_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enderecos ALTER COLUMN endereco_id SET DEFAULT nextval('public.enderecos_endereco_id_seq'::regclass);


--
-- TOC entry 4677 (class 2604 OID 49213)
-- Name: estoque estoque_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.estoque ALTER COLUMN estoque_id SET DEFAULT nextval('public.estoque_estoque_id_seq'::regclass);


--
-- TOC entry 4671 (class 2604 OID 49157)
-- Name: formas_pagamento forma_pagamento_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.formas_pagamento ALTER COLUMN forma_pagamento_id SET DEFAULT nextval('public.formas_pagamento_id_seq'::regclass);


--
-- TOC entry 4676 (class 2604 OID 49204)
-- Name: funcionarios funcionario_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.funcionarios ALTER COLUMN funcionario_id SET DEFAULT nextval('public.funcionarios_funcionario_id_seq'::regclass);


--
-- TOC entry 4672 (class 2604 OID 49166)
-- Name: pagamentos pagamento_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagamentos ALTER COLUMN pagamento_id SET DEFAULT nextval('public.pagamentos_pagamento_id_seq'::regclass);


--
-- TOC entry 4673 (class 2604 OID 49178)
-- Name: pedidos pedido_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pedidos ALTER COLUMN pedido_id SET DEFAULT nextval('public.pedidos_pedido_id_seq'::regclass);


--
-- TOC entry 4693 (class 2606 OID 49199)
-- Name: cartoes cartoes_numero_cartao_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cartoes
    ADD CONSTRAINT cartoes_numero_cartao_key UNIQUE (numero_cartao);


--
-- TOC entry 4695 (class 2606 OID 49197)
-- Name: cartoes cartoes_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cartoes
    ADD CONSTRAINT cartoes_pkey PRIMARY KEY (cartao_id);


--
-- TOC entry 4689 (class 2606 OID 49188)
-- Name: enderecos enderecos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enderecos
    ADD CONSTRAINT enderecos_pkey PRIMARY KEY (endereco_id);


--
-- TOC entry 4691 (class 2606 OID 49190)
-- Name: enderecos enderecos_telefone_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.enderecos
    ADD CONSTRAINT enderecos_telefone_key UNIQUE (telefone);


--
-- TOC entry 4701 (class 2606 OID 49216)
-- Name: estoque estoque_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.estoque
    ADD CONSTRAINT estoque_pkey PRIMARY KEY (estoque_id);


--
-- TOC entry 4681 (class 2606 OID 49161)
-- Name: formas_pagamento formas_pagamento_nome_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.formas_pagamento
    ADD CONSTRAINT formas_pagamento_nome_key UNIQUE (nome);


--
-- TOC entry 4683 (class 2606 OID 49159)
-- Name: formas_pagamento formas_pagamento_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.formas_pagamento
    ADD CONSTRAINT formas_pagamento_pkey PRIMARY KEY (forma_pagamento_id);


--
-- TOC entry 4697 (class 2606 OID 49208)
-- Name: funcionarios funcionarios_cpf_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.funcionarios
    ADD CONSTRAINT funcionarios_cpf_key UNIQUE (cpf);


--
-- TOC entry 4699 (class 2606 OID 49206)
-- Name: funcionarios funcionarios_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.funcionarios
    ADD CONSTRAINT funcionarios_pkey PRIMARY KEY (funcionario_id);


--
-- TOC entry 4685 (class 2606 OID 49168)
-- Name: pagamentos pagamentos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagamentos
    ADD CONSTRAINT pagamentos_pkey PRIMARY KEY (pagamento_id);


--
-- TOC entry 4687 (class 2606 OID 49181)
-- Name: pedidos pedidos_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pedidos
    ADD CONSTRAINT pedidos_pkey PRIMARY KEY (pedido_id);


--
-- TOC entry 4702 (class 2606 OID 49232)
-- Name: pagamentos fk_cartao; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagamentos
    ADD CONSTRAINT fk_cartao FOREIGN KEY (cartao_id) REFERENCES public.cartoes(cartao_id);


--
-- TOC entry 4705 (class 2606 OID 49227)
-- Name: pedidos fk_endereco; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pedidos
    ADD CONSTRAINT fk_endereco FOREIGN KEY (endereco_id) REFERENCES public.enderecos(endereco_id);


--
-- TOC entry 4703 (class 2606 OID 49217)
-- Name: pagamentos fk_forma_pagamento; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagamentos
    ADD CONSTRAINT fk_forma_pagamento FOREIGN KEY (forma_pagamento_id) REFERENCES public.formas_pagamento(forma_pagamento_id);


--
-- TOC entry 4706 (class 2606 OID 49222)
-- Name: pedidos fk_pagamento; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pedidos
    ADD CONSTRAINT fk_pagamento FOREIGN KEY (pagamento_id) REFERENCES public.pagamentos(pagamento_id);


--
-- TOC entry 4704 (class 2606 OID 49169)
-- Name: pagamentos pagamentos_forma_pagamento_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pagamentos
    ADD CONSTRAINT pagamentos_forma_pagamento_id_fkey FOREIGN KEY (forma_pagamento_id) REFERENCES public.formas_pagamento(forma_pagamento_id);


-- Completed on 2025-08-06 17:00:24

--
-- PostgreSQL database dump complete
--

