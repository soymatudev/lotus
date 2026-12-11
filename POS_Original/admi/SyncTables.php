<?php

namespace Admi;

/**
 * SyncTables
 *
 * @Table(name="sync_tables")
 * @Entity
 */
class SyncTables
{
    public function getASClassName()
    {
        return 'Admi.SyncTables';
    }

    /**
     * @var bigint $id
     *
     * @Column(name="id", type="bigint", nullable=false)
     * @Id
     */
    public $id;

    /**
     * @var date $fecha
     *
     * @Column(name="fecha", type="date", nullable=true)
     */
    public $fecha;

    /**
     * @var string $table
     *
     * @Column(name="table", type="string", length=50, nullable=true)
     */
    public $table;

    /**
     * @var string $folio
     *
     * @Column(name="folio", type="string", length=9, nullable=true)
     */
    public $folio;

    /**
     * @var string $status
     *
     * @Column(name="status", type="string", length=1, nullable=true)
     */
    public $status;

    /**
     * @var string $tipMov
     *
     * @Column(name="tip_mov", type="string", length=1, nullable=true)
     */
    public $tipMov;

    /**
     * Set id
     *
     * @param bigint $id
     */
    public function setId($id)
    {
        $this->id = $id;
    }

    /**
     * Get id
     *
     * @return bigint $id
     */
    public function getId()
    {
        return $this->id;
    }

    /**
     * Set fecha
     *
     * @param date $fecha
     */
    public function setFecha($fecha)
    {
        $this->fecha = $fecha;
    }

    /**
     * Get fecha
     *
     * @return date $fecha
     */
    public function getFecha()
    {
        return $this->fecha;
    }

    /**
     * Set table
     *
     * @param string $table
     */
    public function setTable($table)
    {
        $this->table = $table;
    }

    /**
     * Get table
     *
     * @return string $table
     */
    public function getTable()
    {
        return $this->table;
    }

    /**
     * Set folio
     *
     * @param string $folio
     */
    public function setFolio($folio)
    {
        $this->folio = $folio;
    }

    /**
     * Get folio
     *
     * @return string $folio
     */
    public function getFolio()
    {
        return $this->folio;
    }

    /**
     * Set status
     *
     * @param string $status
     */
    public function setStatus($status)
    {
        $this->status = $status;
    }

    /**
     * Get status
     *
     * @return string $status
     */
    public function getStatus()
    {
        return $this->status;
    }
    
	/**
     * Set tipMov
     *
     * @param string $tipMov
     */
    public function setTipMov($tipMov)
    {
        $this->tipMov = $tipMov;
    }

    /**
     * Get tipMov
     *
     * @return string $tipMov
     */
    public function getTipMov()
    {
        return $this->tipMov;
    }
}