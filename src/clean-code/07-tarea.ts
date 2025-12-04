(()=>{

    //* Aplicar el principio de responsabilidad única
    //* Priorizar la composición frente a la herencia

    type HtmlType = 'input'|'select'|'textarea'|'radio';

    class HtmlElement {
        constructor(
            public id: string,
            public type: HtmlType,
        ) {}
    }

    class InputAttributes{
        constructor(
            public value: string,
            public placeholder: string,
        ) {}
    }

    interface inputElement {
        id: string,
        value: string,
        placeholder: string,
    }

    class InputEvents {
        constructor() {
        }
        setFocus() {};
        getValue() {};
        isActive() {};
        removeValue() {};
    }

    class InputElement {
        public html_element: HtmlElement;
        public input_attributes: InputAttributes;
        public input_events: InputEvents;

        constructor({id,value,placeholder}:inputElement) {
            this.html_element = new HtmlElement(id,'input');
            this.input_attributes = new InputAttributes(value,placeholder);
            this.input_events = new InputEvents();
        }
    }



    //? Idea para la nueva clase InputElement

    const nameField = new InputElement(
        {value:'Fernando', placeholder:'Enter first name', id:'txtName'}
    );

    console.log({ nameField });

})()