package fr.autoecole;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.ResponseEntity;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
        properties = {
                "spring.datasource.url=jdbc:h2:mem:actuator;DB_CLOSE_DELAY=-1",
                "spring.jpa.hibernate.ddl-auto=create-drop"
        }
)
class ActuatorPrometheusTest {

    @Autowired
    private TestRestTemplate rest;

    @Test
    void healthAndPrometheusArePublic() {
        ResponseEntity<String> health = rest.getForEntity("/api/health", String.class);
        assertEquals(200, health.getStatusCode().value());
        assertNotNull(health.getBody());
        assertTrue(health.getBody().contains("ok"));

        ResponseEntity<String> actuator = rest.getForEntity("/actuator", String.class);
        assertEquals(200, actuator.getStatusCode().value());

        ResponseEntity<String> prometheus = rest.getForEntity("/actuator/prometheus", String.class);
        assertEquals(200, prometheus.getStatusCode().value());
        assertNotNull(prometheus.getBody());
        assertTrue(prometheus.getBody().contains("jvm_memory_used_bytes"));
        assertTrue(prometheus.getBody().contains("process_cpu_usage"));
    }
}
