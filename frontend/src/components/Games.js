import { useState } from "react"
import { useQuery,useMutation } from "@apollo/client/react"
import { GET_GAMES,GAME_MUTATIONS } from "../graphql/operations"
import Status from "./Status"

const empty = { title:"", platform:"Switch" }

function Games(){

    const {data,loading,error} = useQuery(GET_GAMES)
    const [form, setForm] = useState(empty)
    const [editingId,setEditingId] = useState(null)
    const [createGame] = useMutation(GAME_MUTATIONS.create,
    {
        refetchQueries:[GET_GAMES]
    })
    
    const [updateGame] = useMutation(GAME_MUTATIONS.update,{
        refetchQueries:[GET_GAMES]
    })
    
    const [deleteGame] = useMutation(GAME_MUTATIONS.delete,{
        refetchQueries:[GET_GAMES]
    })



    const submit = async (e) => {
        e.preventDefault()
        const input = {
            title: form.title.trim(),
            platform: form.platform.split(",").map((x) => x.trim()).filter(Boolean)
        };
    
        if(!input.title) return;

        try{
            
            if(editingId) {
                await updateGame({variables:{id:editingId,input}})   
            }
            else{
                await createGame({variables:{input}})
                setForm(empty)
                setEditingId(null)
            }
        } catch(e){
            alert(e.message)
        }
    }

    const edit = (game) => {
        setEditingId(game.id);
        setForm({ title: game.title, platform: game.platform.join(", ") });
    };

    const remove = async (id) => {
        
        const c = window.confirm ("Delete this game? Its reviews will also be deleted")

        if(c) {

            try{
                await deleteGame({ variables: {id} })
            }
            catch (e) {
                alert(e.message)
            }
        }
           
    }


    return(
        <section>
            <h2>Games Component</h2>

            <form className="form" onSubmit={submit}>

                <label>
                    Game Title
                    <input value={form.title} onChange={(e) => setForm({...form, title:e.target.value})} required/>
                </label>

                <label>
                    Platforms (Comma Separated)
                    <input value={form.platform} onChange={(e) => setForm({...form, platform:e.target.value})} placeholder="PS5, XBox,PC" />
                </label>

               <div>
                 <button className="primary">{editingId ? "Update Game" : "Add Game"}</button>
                {
                    editingId && (
                        <button type="button" className="secondary" onClick={() => {
                            setEditingId(null);
                            setForm(empty)
                        }}>
                            Cancel
                        </button>
                    )
                }
               </div>
            </form>

             <Status loading={loading} error={error} />   
            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>title</th>
                            <th>Platforms</th>
                            <th>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                            { data?.games.map((g) =>(
                                <tr key={g.id}>
                                    <td>{g.id}</td>
                                    <td>{g.title}</td>
                                    <td>{g.platform.join(", ")}</td>
                                    <td>
                                        <button className="small" onClick={() => edit(g)}>Edit</button> {" "}
                                        <button className="small danger" onClick={() => remove(g.id)}>Delete</button>
                                    </td>
                                </tr>
                            )
                        )
                            
                        }
                        </tbody>
                    
                </table>
            </div>
        </section>
    )
}

export default Games