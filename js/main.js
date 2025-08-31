



var siteNameInput = document.getElementById('sitename')
var siteUrlInput = document.getElementById('siteurl')



var testList =[]


if(localStorage.getItem('testList') != null ){


    testList= JSON.parse( localStorage.getItem('testList'))

    display ()

}





function add (){
    if(validName()&&validUrl() ) {
        
    var test = {
        name:siteNameInput.value,
        addres:siteUrlInput.value,
        

    }


    testList.push(test)

    localStorage.setItem('testList',JSON.stringify(testList))

display ()

clear () 

    console.log(testList);
    }

}













function clear () {
siteNameInput.value='' 
siteUrlInput.value=''

}





function display (){

    var box =''


for (  var i =0 ; i < testList.length  ; i++ ) {
        box+=`
            <tr>
                <td> ${i+1} </td>
                <td> ${testList[i].name} </td>
                <td>
                <a href=${testList[i].addres}><button id="visit" class="btn btn-visit"><i class="fa-solid fa-eye"></i> Visit</button></a>
                </td>
                <td>
                <button onclick="deleteLine(${i})" id="Delete" class="btn btn-delete pe-2"><i class="fa-solid fa-trash"></i> Delete</button>
                </td>
            </tr>

        `
}


document.getElementById('card').innerHTML =box
}





function deleteLine (index){
    testList.splice(index,1)
    localStorage.setItem( 'testList', JSON.stringify(testList))
    display ()


}



function validName(){

    var regex =/^.{3,}$/

    var alretMsg = document.getElementById('alretMsg')


    if(regex.test(siteNameInput.value)){
        siteNameInput.classList.remove('is-invalid')
        siteNameInput.classList.add('is-valid')
        return true
        alretMsg.classList.add('d-none')


    }
    else{
        siteNameInput.classList.add('is-invalid')
        return false
        alretMsg.classList.remove('d-none')

    }

}



function validUrl(){

    var regex =/^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/.*)?$/
     var alretMsg = document.getElementById('alretMsg')



    if(regex.test(siteUrlInput.value)){
        siteUrlInput.classList.remove('is-invalid')
        siteUrlInput.classList.add('is-valid')
        return true
        alretMsg.classList.add('d-none')

    }
    else{
        siteUrlInput.classList.add('is-invalid')
        return false
        alretMsg.classList.remove('d-none')
    }

}