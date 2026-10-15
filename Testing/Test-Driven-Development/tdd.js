function isTwo(a,b){
    
    if(!a || !b) return null;
    if(typeof a !== "number" && typeof b !== "number") return null
    return a+b;
}
module.exports = isTwo