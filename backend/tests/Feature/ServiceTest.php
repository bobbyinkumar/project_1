<?php

namespace Tests\Feature;

use App\Models\Service;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ServiceTest extends TestCase
{
    use RefreshDatabase;

    protected $adminUser;

    protected function setUp(): void
    {
        parent::setUp();

        $this->adminUser = User::factory()->create([
            'name' => 'Babin Kumar',
            'email' => 'bobbyinkumar@gmail.com',
        ]);
    }

    public function test_can_list_services(): void
    {
        Sanctum::actingAs($this->adminUser);

        Service::create([
            'title' => 'Test Service 1',
            'slug' => 'test-service-1',
            'short_description' => 'Desc 1',
            'content' => 'Content 1',
            'is_active' => 1,
        ]);

        $response = $this->getJson('/api/admin/services');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'status',
                     'data' => [
                         '*' => [
                             'id',
                             'title',
                             'slug',
                             'short_description',
                             'content',
                             'is_active',
                             'created_at',
                             'updated_at',
                         ]
                     ]
                 ]);
    }

    public function test_can_create_service(): void
    {
        Sanctum::actingAs($this->adminUser);

        $payload = [
            'title' => 'New Service',
            'slug' => 'new-service',
            'short_description' => 'New Desc',
            'content' => 'New Content',
            'is_active' => 1,
        ];

        $response = $this->postJson('/api/admin/services', $payload);

        $response->assertStatus(201)
                 ->assertJson([
                     'status' => true,
                     'message' => 'Service created successfully',
                 ]);

        $this->assertDatabaseHas('services', [
            'title' => 'New Service',
            'slug' => 'new-service',
        ]);
    }

    public function test_can_update_service(): void
    {
        Sanctum::actingAs($this->adminUser);

        $service = Service::create([
            'title' => 'Old Service',
            'slug' => 'old-service',
            'short_description' => 'Old Desc',
            'content' => 'Old Content',
            'is_active' => 1,
        ]);

        $payload = [
            'title' => 'Updated Service',
            'slug' => 'updated-service',
            'short_description' => 'Updated Desc',
            'content' => 'Updated Content',
            'is_active' => 0,
        ];

        $response = $this->putJson("/api/admin/services/{$service->id}", $payload);

        $response->assertStatus(201)
                 ->assertJson([
                     'status' => true,
                     'message' => 'Service updated successfully',
                 ]);

        $this->assertDatabaseHas('services', [
            'id' => $service->id,
            'title' => 'Updated Service',
            'slug' => 'updated-service',
            'is_active' => 0,
        ]);
    }

    public function test_can_delete_service(): void
    {
        Sanctum::actingAs($this->adminUser);

        $service = Service::create([
            'title' => 'Delete Me',
            'slug' => 'delete-me',
            'short_description' => 'Desc',
            'content' => 'Content',
            'is_active' => 1,
        ]);

        $response = $this->deleteJson("/api/admin/services/{$service->id}");

        $response->assertStatus(200)
                 ->assertJson([
                     'status' => true,
                     'message' => 'Service deleted successfully',
                 ]);

        $this->assertDatabaseMissing('services', [
            'id' => $service->id,
        ]);
    }
}
