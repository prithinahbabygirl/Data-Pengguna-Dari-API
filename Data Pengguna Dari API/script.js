        async function fetchUsers (){
    try{
       

         const response= await fetch (`https://jsonplaceholder.typicode.com/users`);
         const data = await response.json();

        displayUsers(data);
         console.log(data);
    } catch (error){

        //Lengkapkan kod untuk paparkan mesej ralat
        document.getElementById('users-container') .innerHTML= 
        "<p>Harap Maaf, maklumat anda tidak berjaya.Sila jumpa lagi</p>";
    }

}
        
        //2fungsi papar data 

 
    fetchUsers();
    
    function displayUsers(users){
        const container=document.getElementById('users-container');
        
        users.forEach(user=> {
         container.innerHTML +=
        `<p><strong>ID:</strong> ${user.id}</p> 
        <p><strong>Username:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
         <p><strong>Komen:</strong> ${user.body}</p>
         `;
          
    });
   
}
//1.call API
        //2. tukar data api kepada json
        //3. verify data json
        //4.display data
//1.call API
        //2. tukar data api kepada json
        //3. verify data json
        //4.display data
