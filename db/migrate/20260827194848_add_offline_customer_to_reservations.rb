class AddOfflineCustomerToReservations < ActiveRecord::Migration[8.1]
  def change
    add_column :reservations, :offline_customer, :json, default: {}
  end
end
