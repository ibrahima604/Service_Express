const app=require('./app');
const port=process.env.PORT || 3000;

app.listen((port),()=>{
    console.log(`Le serveur est en cours d'exécution sur le port ${port}`);
})