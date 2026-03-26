# ABI Reference Guide

Este archivo documenta la ubicación y uso de los archivos ABI en el proyecto.

---

## Directorios de ABI

```
rwa-web/
├── abi/                          # ABI originales del repositorio de smart contracts
│   ├── ClaimTopicsRegistry.json
│   ├── ClaimTopicsRegistryCloneFactory.json
│   ├── ComplianceAggregator.json
│   ├── IdentityCloneFactory.json
│   ├── IdentityCloneable.json
│   ├── IdentityRegistry.json
│   ├── MaxBalanceCompliance.json
│   ├── MaxHoldersCompliance.json
│   ├── TokenCloneFactory.json
│   ├── TokenCloneable.json
│   ├── TransferLockCompliance.json
│   └── TrustedIssuersRegistry.json
│
├── web-identity/
│   └── contracts/                # ABI usados por la aplicación Identity
│       ├── ClaimTopicsRegistry.json
│       ├── ClaimTopicsRegistryCloneFactory.json
│       ├── ComplianceAggregator.json
│       ├── IdentityCloneFactory.json        ← Principal para esta app
│       ├── IdentityCloneable.json
│       ├── IdentityRegistry.json
│       ├── MaxBalanceCompliance.json
│       ├── MaxHoldersCompliance.json
│       ├── TokenCloneFactory.json
│       ├── TokenCloneable.json
│       ├── TransferLockCompliance.json
│       └── TrustedIssuersRegistry.json
│
├── web-token/
│   └── lib/contracts/            # ABI y configuración de contratos
│       ├── TokenCloneFactory.json            ← Principal para esta app
│       ├── TokenCloneFactory.ts
│       ├── TokenCloneable.json
│       ├── TokenCloneable.ts
│       ├── ComplianceAggregator.json
│       ├── compliance.ts
│       └── registries.ts
│
└── web-registry-trusted/
    └── lib/contracts/            # ABI para issuer registry
        ├── TrustedIssuersRegistry.ts
        └── TrustedIssuersRegistry.json
```

---

## Mapeo de ABI por Aplicación

### web-identity (Puerto 4001)

| Contrato | Archivo ABI | Ubicación |
|----------|-------------|-----------|
| IdentityCloneFactory | `IdentityCloneFactory.json` | `contracts/IdentityCloneFactory.json` |
| IdentityCloneable | `IdentityCloneable.json` | `contracts/IdentityCloneable.json` |
| ClaimTopicsRegistry | `ClaimTopicsRegistry.json` | `contracts/ClaimTopicsRegistry.json` |
| TrustedIssuersRegistry | `TrustedIssuersRegistry.json` | `contracts/TrustedIssuersRegistry.json` |

**Contratos desplegados (Anvil):**
```
IdentityCloneFactory:    0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
```

### web-token (Puerto 4003)

| Contrato | Archivo ABI | Ubicación |
|----------|-------------|-----------|
| TokenCloneFactory | `TokenCloneFactory.json` | `lib/contracts/TokenCloneFactory.json` |
| TokenCloneable | `TokenCloneable.json` | `lib/contracts/TokenCloneable.json` |
| ComplianceAggregator | `ComplianceAggregator.json` | `lib/contracts/ComplianceAggregator.json` |

**Contratos desplegados (Anvil):**
```
TokenCloneFactory:              0x5FbDB2315678afecb367f032d93F642f64180aa3
ClaimTopicsRegistryCloneFactory: 0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
ComplianceAggregator:           0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9
```

### web-registry-trusted (Puerto 4002)

| Contrato | Archivo ABI | Ubicación |
|----------|-------------|-----------|
| TrustedIssuersRegistry | `TrustedIssuersRegistry.json` | `lib/contracts/TrustedIssuersRegistry.json` |

---

## Formato de los archivos ABI

### Formato 1: Array de funciones
```json
[
  {
    "type": "function",
    "name": "createIdentity",
    "inputs": [...],
    "outputs": [...]
  },
  ...
]
```

### Formato 2: Objeto con metadata
```json
{
  "contractName": "IdentityCloneFactory",
  "abi": [
    {
      "type": "function",
      "name": "createIdentity",
      "inputs": [...],
      "outputs": [...]
    },
    ...
  ]
}
```

**Cómo importar en TypeScript:**
```typescript
import IdentityCloneFactoryData from './contracts/IdentityCloneFactory.json';

const IdentityCloneFactoryABI = Array.isArray(IdentityCloneFactoryData) 
  ? IdentityCloneFactoryData 
  : IdentityCloneFactoryData.abi;
```

---

## Funciones por Contrato

### IdentityCloneFactory (Desplegado en Anvil)
**Dirección:** `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`

| Función | Selector | Descripción |
|---------|---------|-------------|
| `owner()` | `0x8da5cb5b` | Retorna el owner del factory |
| `transferOwnership(address)` | `0xf2fde38b` | Transfiere ownership |
| `renounceOwnership()` | `0x715018a6` | Renuncia al ownership |
| `getTotalIdentities()` | `0x31f718f5` | Retorna el total de identidades |
| `implementation()` | `0x3a4741bd` | Retorna la dirección de implementación |
| `createIdentity(address)` | `0x5b2ab06c` | Crea una nueva identidad |
| `getIdentitiesByOwner(address)` | `0x37bf2249` | Retorna identidades de un owner |
| `getIdentityAt(uint256)` | `0xaee7c802` | Retorna identidad en índice |
| `createIdentityWithClaim(...)` | `0x8d6e23de` | Crea identidad con claim |
| `getGasSavingsInfo()` | `0xdd2e9845` | Info de savings de gas |

### TokenCloneFactory
- `createToken(...) → address token`
- `createTokenWithRegistries(...) → address token`
- `getTotalTokens() → uint256`
- `getTokenAt(uint256 index) → address`
- `adminTokens(address admin, uint256 index) → address`
- `owner() → address`

### ComplianceAggregator
- `addModule(address module)`
- `bindToken(address _token)`
- `getModules() → address[]`
- `isModuleBound(address module) → bool`

### TrustedIssuersRegistry
- `addTrustedIssuer(address _issuer, uint256[] _claimTopics)`
- `removeTrustedIssuer(address _issuer)`
- `getTrustedIssuers() → address[]`
- `isTrustedIssuer(address _issuer) → bool`
- `getIssuerClaimTopics(address _issuer) → uint256[]`

---

## Errores Comunes

### "execution reverted"
Significa que el ABI no coincide con el contrato desplegado. Verificar:
1. Que la dirección del contrato sea correcta
2. Que el ABI contenga las funciones correctas

### "ABI does not match"
El formato del ABI puede ser incorrecto. Asegurarse de usar la propiedad `.abi` si el JSON tiene metadata.

---

## Verificar Contratos Desplegados

```bash
# Verificar que existe bytecode
cast code <CONTRACT_ADDRESS> --rpc-url http://localhost:8545

# Verificar función owner()
cast call <CONTRACT_ADDRESS> "owner()(address)" --rpc-url http://localhost:8545

# Verificar implementación
cast call <CONTRACT_ADDRESS> "implementation()(address)" --rpc-url http://localhost:8545
```

---

## Última actualización
2026-03-25
