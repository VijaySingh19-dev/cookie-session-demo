export const login = (req, res) => {
    const name = req.query.name

    if (!name) {
        return res.send("Please provide a name");
    }

    req.session.user = name
    res.send(`Logged in as ${name} `)
};

export const home = (req, res) => {
    if( req.session.user){
        res.send(`Welcome user : ${ req.session.user}`)
    }
    else{
        res.send("welcome guest , please login")
    }
};

export const profile = (req, res) => {
    if( req.session.user){
        res.send(`This is your profile MR. ${ req.session.user}`)
    }
    else{
        res.send("Please login first")
    }
};

export const logout = (req, res) => {
    req.session.destroy(() => {
        res.send("Logged out successfully")
    })
};