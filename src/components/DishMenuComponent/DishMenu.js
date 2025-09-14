import { Component } from "react";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { CiSearch } from "react-icons/ci";

import DishList from "../DishListComponent/DishList";
import DishType from "../DishType.component/DishType";

import "./DishMenu.css"
import { dishes } from "../../data/mockDishes";


class DishMenu extends Component {
    state = {
        userSearch: "",
        stater: 0,
        maincourse: 0,
        desert: 0,
        sides: 0,
        selectedMealType: "ALL",
        vegOrNonveg: "ALL",
        toglebtnName1: false,
        toglebtnName2: false,
        itemIs: false,
        addedItems: {}
    };
    //Add Item function
    onCountItem = (id) => {
        const dishitem = dishes.find((eachItem) => eachItem.id === id);
        if (!dishitem) return;

        switch (dishitem.mealType) {
            case "STARTER":
                this.setState(prev => ({ stater: prev.stater + 1 }));
                break;
            case "MAIN COURSE":
                this.setState(prev => ({ maincourse: prev.maincourse + 1 }));
                break;
            case "DESSERT":
                this.setState(prev => ({ desert: prev.desert + 1 }));
                break;
            case "SIDES":
                this.setState(prev => ({ sides: prev.sides + 1 }));
                break;
            default:
                break;
        }

        // mark this item as added
        this.setState(prev => ({
            addedItems: { ...prev.addedItems, [id]: true }
        }));
    };
    //Remove Item function
    onRemoveItem = (id) => {
        const dishitem = dishes.find((eachItem) => eachItem.id === id);
        if (!dishitem) return;

        switch (dishitem.mealType) {
            case "STARTER":
                this.setState(prev => ({ stater: Math.max(prev.stater - 1, 0) }));
                break;
            case "MAIN COURSE":
                this.setState(prev => ({ maincourse: Math.max(prev.maincourse - 1, 0) }));
                break;
            case "DESSERT":
                this.setState(prev => ({ desert: Math.max(prev.desert - 1, 0) }));
                break;
            case "SIDES":
                this.setState(prev => ({ sides: Math.max(prev.sides - 1, 0) }));
                break;
            default:
                break;
        }

        // mark this item as removed
        this.setState(prev => {
            const updated = { ...prev.addedItems };
            delete updated[id];
            return { addedItems: updated };
        });
    };
    //Change Food Type
    onChangeVegType = (type) => {
        this.setState({ vegOrNonveg: type });
    };

    render() {
        const { userSearch, stater, maincourse,
            desert, sides, selectedMealType,
            vegOrNonveg, itemIs, addedItems } =
            this.state;
        // Filters Dishes like user search and food type and Veg Non-Veg Food
        const filteredDishes = dishes.filter((dish) => {
            const matchesSearch = dish.name.toLowerCase().includes(userSearch.toLowerCase());
            const matchesMealType =
                selectedMealType === "ALL" || dish.mealType === selectedMealType;
            const matchesVegType =
                vegOrNonveg === "ALL" || dish.type === vegOrNonveg;

            return matchesSearch && matchesMealType && matchesVegType;
        });

        return (
            <div className="bg">
                <div className="dishmenu-bgcontainer">
                    <div className="search-container">
                        <MdKeyboardArrowLeft className="left-icon" />
                        <input
                            type="text"
                            placeholder="Search dish for your party..."
                            className="searchbar"
                            onChange={(e) => this.setState({ userSearch: e.target.value })}
                        />
                        <CiSearch className="search-icon" />
                    </div>

                    <DishType
                        stater={stater}
                        maincourse={maincourse}
                        desert={desert}
                        sides={sides}
                        onChangeMeal={(mealType) => this.setState({ selectedMealType: mealType })}
                    />

                    <div className="filter-container">
                        <p>Main Course Selected ({maincourse})</p>
                        <div className="filters">
                            <div className="btn-filter">
                                <button
                                    onClick={() => {
                                        this.onChangeVegType("NON-VEG");
                                        this.setState((prevState) => ({
                                            toglebtnName1: !prevState.toglebtnName1,
                                            toglebtnName2: false
                                        }));
                                    }}
                                    className={`togled-btn ${this.state.toglebtnName1 ? "togled1" : ""}`}
                                >
                                    <div className="thumb1"></div>
                                </button>
                                <p className="veg-pear">VEG</p>
                            </div>
                            <div className="btn-filter">
                                <button
                                    onClick={() => {
                                        this.onChangeVegType("VEG");
                                        this.setState((prevState) => ({
                                            toglebtnName2: !prevState.toglebtnName2, toglebtnName1: false
                                        }));
                                    }}
                                    className={`togled-btn ${this.state.toglebtnName2 ? "togled2" : ""}`} // ✅ use toglebtnName2
                                >
                                    <div className="thumb2"></div>
                                </button>
                                <p className="non-veg-pear">NON-VEG</p>
                            </div>
                        </div>
                    </div>

                    <DishList
                        filteredDishes={filteredDishes}
                        userSearch={userSearch}
                        onCountItem={this.onCountItem}
                        itemIs={itemIs}
                        onRemoveItem={this.onRemoveItem}
                        addedItems={addedItems}
                    />
                </div>

            </div>
        );
    }
}


export default DishMenu;
