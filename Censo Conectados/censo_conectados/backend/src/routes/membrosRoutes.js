//A função do Routes é definir os endpoints da API e associá-los aos métodos correspondentes do controller. 
// Ela atua como um intermediário entre as requisições HTTP recebidas e a lógica de negócios implementada no controller. 
// Sua responsabilidade é mapear as rotas para os métodos corretos, garantindo que cada requisição seja tratada adequadamente.

import {Router} from 'express'; 
import * as membrosController from '../controllers/membrosController.js'; 

const router = Router(); 

router.get('/', membrosController.listarTodos); 
router.get('/:id', membrosController.buscarPorId); 
router.post('/', membrosController.criar); 
router.put('/:id', membrosController.atualizar); 
router.delete('/:id', membrosController.excluir); 

export default router;


