import { Component, OnInit } from '@angular/core';
import { UserService } from '../../service/user-service';
import { User } from '../../model/User';
import { NgForOf, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModal } from '../../utils/button-modal';

@Component({
  standalone: true,
  selector: 'app-home-component',
  imports: [NgForOf, FormsModule, NgIf],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent implements OnInit {
  users: User[] = [];
  selectedUser: User | null = null;
  constructor(private userService: UserService, private button: ButtonModal) {}

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers(): void {
    this.userService.getUsers().subscribe((response: User[]) => {
      this.users = response;
      console.log(response);
    });
  }

  viewUser(user: User): void {
    this.selectedUser = user;
    this.button.createButton('viewuserModal', 'viewuserModal');
  }

  editUser(user: User): void {
    this.selectedUser = user;
    this.button.createButton('userInputModal', 'userInputModal');
  }

  updateUser(userForm: User) {
    if (userForm.id) {
      return this.userService.updateUser(userForm).subscribe(
        (response) => {
          console.log('User updated successfully:', response);
          this.getUsers(); // Refresh the user list after update
          this.selectedUser = null;
          this.button.closeButton('userInputModal');
        },
        (error) => {
          console.error('Error updating user:', error);
        }
      );
    } else {
      return this.userService.saveUser(userForm).subscribe(
        (response) => {
          console.log('User Created successfully:', response);
          this.getUsers(); // Refresh the user list after update
          this.selectedUser = null;
          this.button.closeButton('userInputModal');
        },
        (error) => {
          console.error('Error updating user:', error);
        }
      );
    }
  }

  addNewUser() {
    this.selectedUser = null;
    this.button.createButton('userInputModal', 'userInputModal');
  }

  deleteUser(user: User): boolean {
     if(confirm("Are you sure you want to remove this ?")){
      if(this.userService.removeUser(user)){
        alert("User removed")
        return true;
      }else{
        alert("Error while removing user")
        return false;
      }
     }
     return false;
  }
}
