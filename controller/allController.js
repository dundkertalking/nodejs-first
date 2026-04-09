const allController = {
   async home(req, res){
        try{
            res.render('index', {
                title:'login'
            })
        }catch(error){
            console.error('data error', error)
        }

    },

     async about(req, res){
        try{
            res.render('about', {
                title:'about'
            })
        }catch(error){
            console.error('data error', error)
        }

    }

}

module.exports = allController