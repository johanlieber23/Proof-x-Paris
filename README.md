# Proof

Proof is een pre-orderdemo voor founders op Launch Day in Parijs. Publiceer een campagne, laat een supporter een gesimuleerde aanbetaling doen en bekijk de telling op de bewijslink.

- [Draaiboek voor zaterdag](PROOF-LAUNCH-DAY.md)
- [Techstack, Codex-skills en testplan](PROOF-TECHSTACK.md)
- [Frontend-demo en startinstructies](proof-frontend-demo/README.md)

Start de demo lokaal vanuit de repo:

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory proof-frontend-demo
```

Open [Proof](http://127.0.0.1:4173/). Betalingen en campagneconcepten zijn gesimuleerd. De echte integraties staan in de techstack.
