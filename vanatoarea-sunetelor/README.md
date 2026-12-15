# Vânătoarea de sunete

Joc de identificare a literelor și cuvintelor, pentru două echipe și ecrane tactile. Catalogul acoperă toate cele 31 de litere ale alfabetului românesc.

Deschide `index.html` într-un browser modern. Fiecare echipă primește o literă și patru imagini; două cuvinte sunt răspunsuri corecte. Fiecare răspuns corect valorează un punct. Pentru Â, copiii găsesc litera în interiorul cuvântului, deoarece Â nu începe în mod obișnuit cuvinte românești. Un răspuns greșit poate fi încercat din nou.

## Extinderea catalogului

- `catalog.js` conține lista alfabetului și cuvintele pentru fiecare literă.
- Fiecare cuvânt are o literă, un număr de planșă (`sheet`) și o celulă (`cell`) de la 0 la 15.
- Ilustrațiile sunt în `assets/phonics-1.png` până la `phonics-5.png`; fiecare planșă are o grilă de 4×4.
- Pentru o literă nouă, adaug-o în `letters` și adaugă cel puțin două intrări `words` cu ilustrațiile corespunzătoare. Pentru litere căutate în interiorul cuvântului, setează `mode: 'inside'`.
