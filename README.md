# Kubernetes Deployment Strategies: Blue/Green & Canary

Este repositorio contiene dos implementaciones completas y reproducibles
de estrategias de despliegue en Kubernetes usando
**Minikube**, **Docker**, **Node.js**, **k6** y **curl**, con Windows PowerShell.

Incluye:

-   ✔ Blue/Green Deployment\
-   ✔ Canary Deployment\
-   ✔ Dockerfile\
-   ✔ Código fuente de cada versión\
-   ✔ Manifiestos Kubernetes de cada tipo de Deployment\
-   ✔ Pruebas con curl\
-   ✔ Pruebas de carga con k6\
-   ✔ Rollback inmediato

------------------------------------------------------------------------

# 📌 Requisitos previos (Windows)

Instalar:

-   **Docker Desktop**
-   **Minikube**
-   **kubectl**
-   **Node.js**
-   **curl**
-   **k6**

------------------------------------------------------------------------

# ================================

# 1) BLUE / GREEN DEPLOYMENT

# ================================

## 📁 Estructura

    blue/
    green/
    Dockerfile
    k8s/
        deployment-blue.yaml
        deployment-green.yaml
        service.yaml
    loadtest.js

Namespace usado: **blue-green-demo**

------------------------------------------------------------------------

## 📦 1.1 Build de imágenes

Desde la raíz del repo:

``` powershell
docker build -t demoapp-blue:v1 -f Dockerfile ./blue
docker build -t demoapp-green:v2 -f Dockerfile ./green
```

Cargar imágenes en Minikube:

``` powershell
minikube image load demoapp-blue:v1
minikube image load demoapp-green:v2
```

------------------------------------------------------------------------

## 🚀 1.2 Aplicar deployments

``` powershell
kubectl create namespace blue-green-demo
kubectl apply -f k8s/deployment-blue.yaml -n blue-green-demo
kubectl apply -f k8s/deployment-green.yaml -n blue-green-demo
```

------------------------------------------------------------------------

## 🌐 1.3 Exponer aplicación

``` powershell
kubectl apply -f k8s/service.yaml -n blue-green-demo
minikube service demo-app-bg-svc -n blue-green-demo --url
```

------------------------------------------------------------------------

## 🟦 1.4 Validar BLUE

``` powershell
curl http://127.0.0.1:XXXX
```

------------------------------------------------------------------------

## 🧪 1.5 Prueba con k6 (Blue)

``` powershell
$env:TARGET_URL = "http://127.0.0.1:XXXX"
k6 run loadtest.js
```

------------------------------------------------------------------------

## 🟩 1.6 Validar GREEN internamente

``` powershell
kubectl exec -it <pod-green> -n blue-green-demo -- curl http://localhost:3000
```

------------------------------------------------------------------------

## 🔀 1.7 Switch Blue → Green

Modificar Service:

``` yaml
selector:
  version: green
```

Aplicar:

``` powershell
kubectl apply -f k8s/service.yaml -n blue-green-demo
```

Validar:

``` powershell
curl http://127.0.0.1:XXXX
```

------------------------------------------------------------------------

## 🔥 1.8 k6 nuevamente (Green)

``` powershell
k6 run loadtest.js
```

------------------------------------------------------------------------

## ↩️ 1.9 Rollback

``` yaml
selector:
  version: blue
```

------------------------------------------------------------------------

# ================================

# 2) CANARY DEPLOYMENT

# ================================

## 📁 Estructura

    canary-v1/
    canary-v2/
    k8s-canary/
        deployment-stable.yaml
        deployment-canary.yaml
        service-canary.yaml

Namespace usado: **canary-demo**

------------------------------------------------------------------------

## 🧱 2.1 Build de imágenes

``` powershell
docker build -t canary-stable:v1 -f Dockerfile ./canary-v1
docker build -t canary-v2:v2 -f Dockerfile ./canary-v2
```

Cargar en Minikube:

``` powershell
minikube image load canary-stable:v1
minikube image load canary-v2:v2
```

------------------------------------------------------------------------

## 🚀 2.2 Aplicar deployments

``` powershell
kubectl create namespace canary-demo
kubectl apply -f k8s-canary/deployment-stable.yaml
kubectl apply -f k8s-canary/deployment-canary.yaml
```

Stable → 9 pods\
Canary → 1 pod

------------------------------------------------------------------------

## 🌐 2.3 Exponer

``` powershell
kubectl apply -f k8s-canary/service-canary.yaml
minikube service canary-demo-svc -n canary-demo --url
```

------------------------------------------------------------------------

## 🧪 2.4 Pruebas con curl

Ejecutar varias veces:

``` powershell
curl http://127.0.0.1:XXXX
```

Resultados esperados:

-   \~90% → STABLE (v1)
-   \~10% → CANARY (v2)

------------------------------------------------------------------------

## 🧪 2.5 Pruebas con k6

``` powershell
$env:TARGET_URL = "http://127.0.0.1:XXXX"
k6 run loadtest.js
```

Luego revisar logs:

``` powershell
kubectl logs -l version=v1 -n canary-demo
kubectl logs -l version=v2 -n canary-demo
```

------------------------------------------------------------------------

## 🚀 2.6 Promover canary

### 50/50:

``` powershell
kubectl scale deployment canary-stable --replicas=5 -n canary-demo
kubectl scale deployment canary-v2 --replicas=5 -n canary-demo
```

### 100% canary:

``` powershell
kubectl scale deployment canary-stable --replicas=0 -n canary-demo
kubectl scale deployment canary-v2 --replicas=10 -n canary-demo
```

------------------------------------------------------------------------

## ↩️ 2.7 Rollback inmediato

``` powershell
kubectl scale deployment canary-v2 --replicas=0 -n canary-demo
kubectl scale deployment canary-stable --replicas=10 -n canary-demo
```

------------------------------------------------------------------------
