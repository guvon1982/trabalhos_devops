# Atividade pratica 5 - Docker

Aluno: Gustavo Almeida von Sperling de Lima - 2414290052

Disciplina: Manutenção de Software e DevOps (ADS031)

Professor: Prof. Me. Regiano S. Alves

## Objetivo

Criar imagens e containers com Docker, executar um container Nginx, construir uma imagem MySQL própria, restaurar dados por script SQL e validar persistência usando volume.

## Estrutura

```text
atividade_pratica_05_docker_2414290052_Gustavo_von_Sperling/
  Dockerfile
  api/
    db/
      script.sql
      insert_produtos_extras.sql
```

## Comandos principais

### 1. Verificar Docker

```bash
docker --version
```

### 2. Executar Nginx

```bash
docker run -d -p 8080:80 --name nginx nginx
docker ps
docker images
docker stop nginx
docker rmi -f nginx
```

Validação no navegador:

```text
http://localhost:8080
```

### 3. Construir a imagem MySQL

Na raiz desta pasta:

```bash
docker build -t mysql-image -f Dockerfile .
docker images
```

### 4. Executar container sem volume

```bash
docker run -d --rm --name mysql-container mysql-image
docker ps
```

Restaurar o banco:

```bash
docker exec -i mysql-container mysql -uroot -pteste < api/db/script.sql
```

Consultar os dados:

```bash
docker exec -i mysql-container mysql -uroot -pteste -e "USE bd_produtos; SELECT * FROM produtos;"
```

### 5. Demonstrar perda de dados sem volume

```bash
docker stop mysql-container
docker run -d --rm --name mysql-container mysql-image
docker exec -i mysql-container mysql -uroot -pteste -e "SHOW DATABASES;"
docker stop mysql-container
```

Sem volume, o banco `bd_produtos` nao permanece depois que o container e recriado.

### 6. Executar container com volume

No Windows PowerShell, execute na raiz desta pasta:

```powershell
docker run -d -v "${PWD}/api/db/dados-mysql:/var/lib/mysql" --rm --name mysql-container mysql-image
```

No Git Bash/Linux, execute na raiz desta pasta:

```bash
docker run -d -v "$(pwd)/api/db/dados-mysql:/var/lib/mysql" --rm --name mysql-container mysql-image
```

Restaurar dados iniciais:

```bash
docker exec -i mysql-container mysql -uroot -pteste < api/db/script.sql
```

Inserir produtos extras:

```bash
docker exec -i mysql-container mysql -uroot -pteste < api/db/insert_produtos_extras.sql
```

Validar produtos:

```bash
docker exec -i mysql-container mysql -uroot -pteste -e "USE bd_produtos; SELECT * FROM produtos;"
```

### 7. Validar persistencia

```bash
docker stop mysql-container
docker run -d -v "${PWD}/api/db/dados-mysql:/var/lib/mysql" --rm --name mysql-container mysql-image
docker exec -i mysql-container mysql -uroot -pteste -e "USE bd_produtos; SELECT * FROM produtos;"
docker stop mysql-container
```

Com o volume, os produtos permanecem mesmo após parar e recriar o container.
