

function MyAccount() {
  return (
        <div className="sizeAccount"> 
            <h1 className="headerAccount"> My Account</h1>
            <div className="inlineMyAccount">
                <h3>Username:</h3> 
                <p> Get username form database</p>
                <button className="buttonAccount">Change username</button>
            </div>
            <div className="inlineMyAccount">
                <h3> Password: </h3>
                <p> Get password from database</p>
                <button className="buttonAccount">Change password</button>
            </div>

            <div>
                <h2> Shared notes </h2>
                <div id="containerNotesAccount"> Your shared notes will be shown here </div>

            </div>

            <br></br>
            <button className="buttonAccount" id="buttonLogOut">Log out</button>


        </div>

  );
}

export default MyAccount;
