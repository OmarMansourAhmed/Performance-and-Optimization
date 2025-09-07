import Button from "./ui/Button"
import Input from "./ui/Input"
import Textarea from "./ui/Textarea"


const Loginform = () => {
    // console.log(`<Loginform /> rendered`);

    return (
        <form action="" className="space-y-2 max-w-sm mx-auto">
            <Input placeholder="Username" type="text" id="username"/>
            <Input placeholder="Email" type="email" id="email"/>
            <Input placeholder="Password" type="password" id="password"/>
            <Textarea placeholder="Message" id="message" rows={4}/>

            <Button>Send Feedback</Button>
        </form>
    )
}

export default Loginform