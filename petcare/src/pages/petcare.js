
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./petcare.css";

export default function PetDashboard() {
  const [pets, setPets] = useState([]);
  const [newPet, setNewPet] = useState({
    type: "Dog",
    name: "",
    breed: "",
    height: "",
    weight: "",
    birthDate: "",
  });
  const [editPet, setEditPet] = useState(null);

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    const res = await axios.get("http://localhost:8080/pets");
    setPets(res.data);
  };

  const addPet = async () => {
    await axios.post("http://localhost:8080/pets", newPet);
    fetchPets();
    setNewPet({ type: "Dog", name: "", breed: "", height: "", weight: "", birthDate: "" });
  };

  const updatePet = async () => {
    if (!editPet) return;
    await axios.put(`http://localhost:8080/pets/${editPet.id}`, editPet);
    fetchPets();
    setEditPet(null);
  };

  const deletePet = async (id) => {
    await axios.delete(`http://localhost:8080/pets/${id}`);
    fetchPets();
  };

  return (
    <div className="pd-wrapper">
      <div className="pd-top">
        {/* Add Pet */}
        <section className="pd-card">
          <h3 className="pd-title">Add Pet</h3>
          <div className="pd-form">
            <label>
              Type
              <select
                id="add-type"
                value={newPet.type}
                onChange={(e) => setNewPet({ ...newPet, type: e.target.value })}
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
              </select>
            </label>

            <label>
              Name
              <input
                id="add-name"
                value={newPet.name}
                onChange={(e) => setNewPet({ ...newPet, name: e.target.value })}
                placeholder="e.g., Max"
              />
            </label>

            <label>
              Breed
              <input
                id="add-breed"
                value={newPet.breed}
                onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })}
                placeholder="e.g., Golden Retriever"
              />
            </label>

            <label>
              Height (cm)
              <input
                id="add-height"
                type="number"
                step="0.1"
                value={newPet.height}
                onChange={(e) => setNewPet({ ...newPet, height: e.target.value })}
                placeholder="e.g., 45.5"
              />
            </label>

            <label>
              Weight (kg)
              <input
                id="add-weight"
                type="number"
                step="0.1"
                value={newPet.weight}
                onChange={(e) => setNewPet({ ...newPet, weight: e.target.value })}
                placeholder="e.g., 20.0"
              />
            </label>

            <label>
              Birthday
              <input
                id="add-birthDate"
                type="date"
                value={newPet.birthDate}
                onChange={(e) => setNewPet({ ...newPet, birthDate: e.target.value })}
              />
            </label>

            <div className="pd-actions">
              <button id="add-submit" className="btn btn-primary" onClick={addPet}>
                Add
              </button>
            </div>
          </div>
        </section>

        {/* Update Pet */}
        <section className="pd-card">
          <h3 className="pd-title">Update Pet</h3>
          {editPet ? (
            <div className="pd-form">
              <label>
                Type
                <select
                  id="upd-type"
                  value={editPet.type}
                  onChange={(e) => setEditPet({ ...editPet, type: e.target.value })}
                >
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                </select>
              </label>

              <label>
                Name
                <input
                  id="upd-name"
                  value={editPet.name}
                  onChange={(e) => setEditPet({ ...editPet, name: e.target.value })}
                />
              </label>

              <label>
                Breed
                <input
                  id="upd-breed"
                  value={editPet.breed}
                  onChange={(e) => setEditPet({ ...editPet, breed: e.target.value })}
                />
              </label>

              <label>
                Height (cm)
                <input
                  id="upd-height"
                  type="number"
                  step="0.1"
                  value={editPet.height}
                  onChange={(e) => setEditPet({ ...editPet, height: e.target.value })}
                />
              </label>

              <label>
                Weight (kg)
                <input
                  id="upd-weight"
                  type="number"
                  step="0.1"
                  value={editPet.weight}
                  onChange={(e) => setEditPet({ ...editPet, weight: e.target.value })}
                />
              </label>

              <label>
                Birthday
                <input
                  id="upd-birthDate"
                  type="date"
                  value={editPet.birthDate}
                  onChange={(e) => setEditPet({ ...editPet, birthDate: e.target.value })}
                />
              </label>

              <div className="pd-actions">
                <button id="upd-submit" className="btn btn-primary" onClick={updatePet}>
                  Update
                </button>
                <button className="btn" onClick={() => setEditPet(null)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="pd-hint">Click “Edit” on a row below to load it here.</p>
          )}
        </section>
      </div>

      {/* Table */}
      <section className="pd-table-wrap">
        <h3 className="pd-title">All Pets</h3>
        <div className="pd-table-scroll">
          <table className="pd-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Name</th>
                <th>Breed</th>
                <th>Height</th>
                <th>Weight</th>
                <th>Birthday</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pets.map((pet) => (
                <tr key={pet.id}>
                  <td>{pet.id}</td>
                  <td>{pet.type}</td>
                  <td>{pet.name}</td>
                  <td>{pet.breed}</td>
                  <td>{pet.height}</td>
                  <td>{pet.weight}</td>
                  <td>{pet.birthDate}</td>
                  <td className="pd-row-actions">
                    <button className="btn btn-ghost" onClick={() => setEditPet(pet)}>
                      Edit
                    </button>
                    <button className="btn btn-danger" onClick={() => deletePet(pet.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {pets.length === 0 && (
                <tr>
                  <td className="pd-empty" colSpan="8">No pets yet. Add one above.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
