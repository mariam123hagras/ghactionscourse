function greet(name){
    return `Hello, ${name}`;
}
modules.exports=greet;
if(require.main === module){
    console.log(greet("World"));

}
