export const cookieHome = (req, res) => {
    if(req.cookies.name){
        res.send(`Welcome back ${req.cookies.name} , Total visits = ${req.cookies.visits}`)
    }
    else{
        res.send("Hello new user")
        console.log("First time")
    }
};

export const setName = (req, res) => {
    const name = req.query.name
    res.cookie('name', name, { maxAge: 1000 * 60 * 60 });
    res.cookie('visits', 1, { maxAge: 1000 * 60 * 60 });
    res.send("Cookie have been created")
};

export const visit = (req, res) => {
    let visit_count = req.cookies.visits;
    const name = req.cookies.name || "Guest";

    if (visit_count) {     
        visit_count = Number(visit_count) + 1;
    } else {
        visit_count = 1;      
    }

    res.cookie("visits", visit_count, {
        httpOnly: true,
        maxAge: 1000 * 60 * 60
    });

    res.send(`Hello ${name}, Total visits = ${visit_count}`);
};

export const reset = (req, res) => {
    res.clearCookie('name')
    res.clearCookie('visits');
    res.send("Cookies has been cleared")
};