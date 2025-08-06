--
-- PostgreSQL database dump
--

-- Dumped from database version 17.4
-- Dumped by pg_dump version 17.4

-- Started on 2025-08-06 17:01:32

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

--
-- TOC entry 4852 (class 0 OID 49192)
-- Dependencies: 226
-- Data for Name: cartoes; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cartoes (cartao_id, numero_cartao, cvv, validade, nome_cartao) FROM stdin;
\.


--
-- TOC entry 4850 (class 0 OID 49183)
-- Dependencies: 224
-- Data for Name: enderecos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.enderecos (endereco_id, rua, numero, complemento, telefone) FROM stdin;
\.


--
-- TOC entry 4856 (class 0 OID 49210)
-- Dependencies: 230
-- Data for Name: estoque; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.estoque (estoque_id, produto, quantidade, validade, tipo) FROM stdin;
\.


--
-- TOC entry 4844 (class 0 OID 49154)
-- Dependencies: 218
-- Data for Name: formas_pagamento; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.formas_pagamento (forma_pagamento_id, nome) FROM stdin;
1	Pix
2	Cartão
3	Dinheiro
\.


--
-- TOC entry 4854 (class 0 OID 49201)
-- Dependencies: 228
-- Data for Name: funcionarios; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.funcionarios (funcionario_id, nome, cpf, funcao, salario) FROM stdin;
\.


--
-- TOC entry 4846 (class 0 OID 49163)
-- Dependencies: 220
-- Data for Name: pagamentos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.pagamentos (pagamento_id, valor, forma_pagamento_id, data_pagamento, cartao_id) FROM stdin;
\.


--
-- TOC entry 4848 (class 0 OID 49175)
-- Dependencies: 222
-- Data for Name: pedidos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.pedidos (pedido_id, nome_cliente, sabor, quantidade, data_pedido, status, pagamento_id, endereco_id) FROM stdin;
\.


--
-- TOC entry 4862 (class 0 OID 0)
-- Dependencies: 225
-- Name: cartoes_cartao_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cartoes_cartao_id_seq', 11, true);


--
-- TOC entry 4863 (class 0 OID 0)
-- Dependencies: 223
-- Name: enderecos_endereco_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.enderecos_endereco_id_seq', 24, true);


--
-- TOC entry 4864 (class 0 OID 0)
-- Dependencies: 229
-- Name: estoque_estoque_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.estoque_estoque_id_seq', 21, true);


--
-- TOC entry 4865 (class 0 OID 0)
-- Dependencies: 217
-- Name: formas_pagamento_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.formas_pagamento_id_seq', 3, true);


--
-- TOC entry 4866 (class 0 OID 0)
-- Dependencies: 227
-- Name: funcionarios_funcionario_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.funcionarios_funcionario_id_seq', 14, true);


--
-- TOC entry 4867 (class 0 OID 0)
-- Dependencies: 219
-- Name: pagamentos_pagamento_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.pagamentos_pagamento_id_seq', 21, true);


--
-- TOC entry 4868 (class 0 OID 0)
-- Dependencies: 221
-- Name: pedidos_pedido_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.pedidos_pedido_id_seq', 19, true);


-- Completed on 2025-08-06 17:01:32

--
-- PostgreSQL database dump complete
--

