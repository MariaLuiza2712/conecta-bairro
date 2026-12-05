CREATE DATABASE  IF NOT EXISTS `conecta_bairro` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `conecta_bairro`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: conecta_bairro
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `categorias`
--

DROP TABLE IF EXISTS `categorias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categorias` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nome` (`nome`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categorias`
--

LOCK TABLES `categorias` WRITE;
/*!40000 ALTER TABLE `categorias` DISABLE KEYS */;
INSERT INTO `categorias` VALUES (1,'Alimentação'),(4,'Artesanato'),(2,'Beleza e estética'),(5,'Casa e decoração'),(7,'Educação e aulas'),(11,'Outros'),(10,'Pets'),(6,'Saúde e bem-estar'),(8,'Serviços e manutenção'),(9,'Tecnologia'),(3,'Vestuário e acessórios');
/*!40000 ALTER TABLE `categorias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `negocios`
--

DROP TABLE IF EXISTS `negocios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `negocios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(150) NOT NULL,
  `descricao` text NOT NULL,
  `categoria_id` int NOT NULL,
  `categoria_outros` varchar(100) DEFAULT NULL,
  `whatsapp` varchar(20) NOT NULL,
  `telefone` varchar(20) DEFAULT NULL,
  `email_publico` varchar(150) DEFAULT NULL,
  `cep` varchar(8) NOT NULL,
  `rua` varchar(150) NOT NULL,
  `numero` varchar(20) NOT NULL,
  `complemento` varchar(100) DEFAULT NULL,
  `bairro` varchar(100) NOT NULL,
  `cidade` varchar(100) NOT NULL DEFAULT 'Campinas',
  `estado` char(2) NOT NULL DEFAULT 'SP',
  `foto` varchar(255) DEFAULT NULL,
  `usuario_id` int NOT NULL,
  `criado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `usuario_id` (`usuario_id`),
  KEY `fk_negocios_categoria` (`categoria_id`),
  CONSTRAINT `fk_negocios_categoria` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`),
  CONSTRAINT `fk_negocios_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `negocios`
--

LOCK TABLES `negocios` WRITE;
/*!40000 ALTER TABLE `negocios` DISABLE KEYS */;
INSERT INTO `negocios` VALUES (1,'Cantinho da Antonella','Pequeno negócio de bolos caseiros, doces e sobremesas feitos com carinho.',1,NULL,'19987654321','1932345678','contato@cantinhodaantonella.com','13010000','Rua das Flores','125','Sala 2','Centro','Campinas','SP',NULL,1,'2026-11-23 13:41:39'),(3,'Sabor Leve','Produção de refeições caseiras congeladas, preparadas com ingredientes selecionados e temperos naturais. Uma opção prática e saborosa para quem busca economizar tempo sem abrir mão de uma boa refeição.',1,NULL,'(19) 98765-4321',NULL,'contato@saborleve.com.br','13010111','Rua Conceição','250','Loja 02','Centro','Campinas','SP',NULL,2,'2026-12-04 03:15:00'),(4,'Arte em Fios','Peças artesanais em crochê, incluindo bolsas, acessórios e itens decorativos personalizados.',4,NULL,'(19) 97654-3210',NULL,'contato@arteemfios.com.br','13076000','Rua Paula Bueno','850','Casa 1','Taquaral','Campinas','SP',NULL,5,'2026-12-04 03:20:37'),(5,'Sabor de Casa','Produção de salgados e comidas caseiras para festas, reuniões e encomendas.',1,NULL,'(19) 99998-7766',NULL,'contato@sabordecasa.com.br','13060000','Avenida Ruy Rodrigues','1500','Salão 01','Ouro Verde','Campinas','SP',NULL,7,'2026-12-04 03:24:53'),(6,'Estilo Barber','Barbearia especializada em cortes masculinos e cuidados com a barba, com atendimento personalizado.',2,NULL,'(19) 98877-6655',NULL,'contato@estilobarber.com.br','13025002','Rua Coronel Quirino','1200','Sala 03','Cambuí','Campinas','SP',NULL,8,'2026-12-04 03:28:54'),(7,'Brilho & Cuidado','Serviços de limpeza residencial e organização de ambientes, com atendimento personalizado.',8,NULL,'(19) 99123-4567',NULL,'contato@brilhoecuidado.com.br','13084000','Avenida Santa Isabel','500','Atendimento sob agendamento','Barão Geraldo','Campinas','SP',NULL,9,'2026-12-04 03:40:31'),(8,'Barbearia Dom Felipe','Barbearia especializada em cortes masculinos modernos, barba e cuidados pessoais. Com ambiente sofisticado, atendimento personalizado e profissionais experientes, oferece serviços de qualidade para clientes que valorizam estilo, conforto e praticidade.',2,NULL,'(19) 99876-5432',NULL,'contato@domfelipe.com.br','13025002','Rua Coronel Quirino','1450','Loja 05','Cambuí','Campinas','SP',NULL,10,'2026-12-04 03:59:10'),(9,'Espaço em Ordem','Serviço especializado em organização de ambientes residenciais, otimização de espaços pequenos e planejamento de soluções práticas de armazenamento. Ajuda clientes a transformar cômodos desorganizados em ambientes funcionais e agradáveis.',5,NULL,'(19) 99123-4567','(19) 3234-5678','contato@espacoemordem.com.br','13015100','Rua Barreto Leme','850',NULL,'Centro','Campinas','SP',NULL,11,'2026-12-05 02:12:56');
/*!40000 ALTER TABLE `negocios` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produtos_servicos`
--

DROP TABLE IF EXISTS `produtos_servicos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produtos_servicos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(150) NOT NULL,
  `descricao` text NOT NULL,
  `preco` decimal(10,2) DEFAULT NULL,
  `tipo` enum('produto','servico') NOT NULL,
  `imagem` varchar(255) DEFAULT NULL,
  `negocio_id` int NOT NULL,
  `criado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_produtos_servicos_negocio` (`negocio_id`),
  CONSTRAINT `fk_produtos_servicos_negocio` FOREIGN KEY (`negocio_id`) REFERENCES `negocios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produtos_servicos`
--

LOCK TABLES `produtos_servicos` WRITE;
/*!40000 ALTER TABLE `produtos_servicos` DISABLE KEYS */;
INSERT INTO `produtos_servicos` VALUES (3,'Brigadeiro com granulado','Brigadeiro caseiro tradicional.',4.75,'produto',NULL,1,'2026-12-01 16:31:16'),(5,'Marmita de frango grelhado','Refeição caseira com filé de frango grelhado, arroz, feijão e legumes selecionados.',22.00,'produto',NULL,3,'2026-12-04 03:17:24'),(6,'Escondidinho de carne','Escondidinho preparado com purê de mandioca cremoso e recheio de carne moída temperada.',25.00,'produto',NULL,3,'2026-12-04 03:17:47'),(7,'Lasanha à bolonhesa','Lasanha artesanal com camadas de massa, molho à bolonhesa, presunto e queijo.',30.00,'produto',NULL,3,'2026-12-04 03:18:16'),(9,'Porta-copos artesanal','Conjunto de porta-copos feitos à mão, com acabamento delicado e diferentes opções de cores.',25.00,'produto',NULL,4,'2026-12-04 03:21:45'),(11,'Cento de mini coxinhas','Cento de mini coxinhas recheadas com frango temperado, preparadas para festas e eventos.',85.00,'produto',NULL,5,'2026-12-04 03:25:40'),(12,'Torta de frango','Torta salgada caseira com massa macia e recheio cremoso de frango desfiado.',50.00,'produto',NULL,5,'2026-12-04 03:25:59'),(13,'Kit festa','Kit com seleção de salgadinhos variados, ideal para pequenas comemorações e reuniões.',120.00,'produto',NULL,5,'2026-12-04 03:26:30'),(14,'Corte masculino','Corte de cabelo masculino personalizado, de acordo com o estilo e a preferência do cliente.',40.00,'servico',NULL,6,'2026-12-04 03:37:31'),(15,'Corte e barba','Serviço completo com corte de cabelo e aparação da barba, incluindo acabamento e alinhamento.',65.00,'servico',NULL,6,'2026-12-04 03:37:56'),(16,'Barba','Aparação e modelagem da barba, com acabamento cuidadoso para valorizar o visual.',30.00,'servico',NULL,6,'2026-12-04 03:38:14'),(17,'Limpeza residencial básica','Limpeza de manutenção com organização dos ambientes, remoção de poeira e higienização de superfícies.',120.00,'servico',NULL,7,'2026-12-04 03:41:13'),(18,'Limpeza completa','Limpeza detalhada dos ambientes, incluindo pisos, móveis, cozinha e banheiros.',180.00,'servico',NULL,7,'2026-12-04 03:41:34'),(19,'Organização de ambientes','Organização de espaços residenciais, com disposição de objetos e otimização dos ambientes.',90.00,'servico',NULL,7,'2026-12-04 03:41:54'),(20,'Corte masculino premium','Corte personalizado com acabamento profissional e técnicas modernas.',55.00,'servico',NULL,8,'2026-12-04 04:00:05'),(21,'Barba completa','Modelagem, aparação e acabamento da barba com toalha quente.',40.00,'servico',NULL,8,'2026-12-04 04:00:33'),(22,'Cabelo e barba','Combinação de corte masculino e modelagem completa da barba.',85.00,'servico',NULL,8,'2026-12-04 04:01:03'),(23,'Finalização e penteado','Finalização com produtos profissionais para valorizar o estilo.',25.00,'servico',NULL,8,'2026-12-04 04:01:44'),(24,'Bolsa artesanal de crochê','Bolsa feita à mão com fios de qualidade, ideal para passeios e uso diário.',99.90,'produto',NULL,4,'2026-12-04 14:38:30'),(25,'Encomenda personalizada de crochê','Produção de peças artesanais sob encomenda, com escolha de cores, tamanho e modelo.',120.00,'servico',NULL,4,'2026-12-04 14:39:07'),(26,'Consultoria de organização residencial','Avaliação dos ambientes da residência para identificar problemas de organização e propor soluções práticas para aproveitar melhor os espaços, facilitando a rotina dos moradores.',120.00,'servico',NULL,9,'2026-12-05 02:14:02'),(27,'Planejamento de armários','Planejamento personalizado da disposição interna de armários, considerando as necessidades do cliente e a melhor forma de organizar roupas, acessórios, utensílios e objetos pessoais.',180.00,'servico',NULL,9,'2026-12-05 02:14:27'),(28,'Kit organizador de gavetas','Conjunto de divisórias organizadoras para separar pequenos objetos, roupas íntimas, acessórios e utensílios, mantendo as gavetas mais práticas e organizadas.',45.00,'produto',NULL,9,'2026-12-05 02:14:47'),(29,'Caixas organizadoras empilháveis','Caixas resistentes e empilháveis, ideais para guardar objetos, documentos, brinquedos e acessórios, aproveitando melhor o espaço em armários e prateleiras.',65.00,'produto',NULL,9,'2026-12-05 02:15:15');
/*!40000 ALTER TABLE `produtos_servicos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `senha` varchar(255) NOT NULL,
  `tipo` enum('visitante','empreendedor') NOT NULL DEFAULT 'visitante',
  `criado_em` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'Antonella Melo Coelho','antonella@email.com','$2b$10$aEjWD.ahG2k9RW7hneU9Se1nxptAXhtI2vid5g6x179j2vEqwTgF2','empreendedor','2026-11-20 19:25:09'),(2,'Mariana Oliveira','mariana.oliveira.teste@gmail.com','$2b$10$FuNbPZRv4FyYb2oZgDBYSeiCwf47TTedjJTlXspHcspSeXISNuFCi','empreendedor','2026-11-25 20:38:36'),(5,'Rafael Costa Almeida','rafael.costa@teste.com','$2b$10$VTrHN26E9XBVfeECBZhcgeM9LUX3eTwX2PTQ5FHoZOwfvnDu7tdHW','empreendedor','2026-12-03 20:02:16'),(7,'Camila Ferreira Souza','camila.ferreira@teste.com','$2b$10$Hq3zKAk5RQHFHuHCG7VHKObRFUneEJilL51LadXMz/f4PXIAr8ErG','empreendedor','2026-12-04 02:07:24'),(8,'Lucas Mendes Rocha','lucas.mendes@teste.com','$2b$10$tsZyP7H4cFMCGXy.zIxCE.eYtHS5nOAAUOyG7mFE6BO3PiCE1Dz4.','empreendedor','2026-12-04 02:08:55'),(9,'Juliana Martins Lima','juliana.martins@teste.com','$2b$10$HiTsGnff.9gq8Kxr8zhbyOl159j731zLOyDjycp3ebOz/BKc1raBW','empreendedor','2026-12-04 02:09:34'),(10,'Luis Felipe Ribeiro','luisf@email.com','$2b$10$7eHyOt0Cgt.p1VVZWdc6ce0fjRDdB8HJvw50gG/O5lGks6boBotn6','empreendedor','2026-12-04 03:55:44'),(11,'Daniel Coelho','danielcoelho@email.com','$2b$10$ffFOBeCBUq6bfncNqSdHqOOlHBN9j2.spS7WLPKIDgwMR3IDHmcRa','empreendedor','2026-12-05 02:09:40');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-05  0:16:38
