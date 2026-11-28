import './Login.css';
import orangehrmimg from '../../assets/images/ohrm_branding.png';
function Login(){
    
    return(
        <>
        <main className="form-signin w-100 m-auto"> <form>

             <img className="mb-4 d-block mx-auto margin-top w-75" 
                  src={orangehrmimg} alt="" width="300" height="57"/> 
                  <h1 className="h3 mb-3 fw-normal text-center font-monospace">Login</h1> <div className="form-floating">
                    
                    <div className='form-floating mb-5'>
                       <input type="email" className="form-control rounded-4 w-100 h-75" id="floatingInput" placeholder="Username"/>
                       <label htmlFor="floatingInput">Username</label> </div>
                   </div>

                    <div className="form-floating mt-5"> 
                        <input type="password" className="form-control rounded-4 w-100" id="floatingPassword" placeholder="Password"/>
                     <label htmlFor="floatingPassword">Password</label>
                   </div>
                     
                      <div className="mt-5"> 
         <button className="btn btn-warning w-100 rounded-4 py-2 " type="submit">Sign in</button> 
                  
         </div>
        <p className="fs-xs mt-5 mb-3 text-body-secondary text-center footer-text">OrangeHRM OS 5.9
          <br />
          © 2005 - 2026
          <a href="https://orangehrm.com/" target='_blank'
          rel="noopener noreferrer">
          &nbsp;
             OrangeHRM,Inc.</a>
            All rights reserved.
        </p>
         </form> </main>

        </>
    )
}

export default Login;